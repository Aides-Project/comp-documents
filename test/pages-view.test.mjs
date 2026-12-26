import {test} from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import manifest from '../component/component.json' with {type:'json'}
import page from '../component/views/pages.json' with {type:'json'}
import api from '../component/connector/applepages.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}
import sample from './fixtures/contracts-pages.json' with {type:'json'}

const flatten = controls => controls.flatMap(c => [c,...flatten(c.children ?? [])])
const controls = flatten(page.layout)
const action = id => page.actions.find(a => a.id === id)
const field = id => controls.find(c => c.id === id)
const accepts = sample.filter(s => s.expect === 'accept')
const inspected = accepts.find(s => s.operation === 'inspect').output

function request(id, draft = {}, result) {
  return Object.fromEntries(Object.entries(action(id).input).map(([key,token]) => {
    if (!token.startsWith('$')) return [key,token]
    const [source,field] = token.split('.')
    const values = source === '$state' ? {...page.state,...draft} : result
    assert.ok(values && Object.hasOwn(values,field), 'Missing '+token)
    return [key,values[field]]
  }))
}

test('Pages stays separate from Word and never launches on page load', () => {
  assert.deepEqual(manifest.views.map(v => [v.id,v.requires]), [
    ['editor',['connector:documents']], ['pages',['connector:applepages']],
    ['googledocs',['connector:googledocs']], ['docxcopy',['connector:googledocs']]
  ])
  assert.equal(page.presentationVersion,4)
  assert.deepEqual(page.dataSources ?? [],[])
  assert.equal(page.refresh,undefined)
  assert.deepEqual(new Set(page.actions.map(a => a.operation)),new Set(api.operations.map(o => o.id)))
  assert.ok(page.actions.length <= 24 && controls.length <= 200)
  for (const section of [page,...controls.filter(c => c.type === 'sheet')]) {
    assert.ok((section.layout ?? section.children).some(c => c.type === 'binding' && !c.id))
  }
  for (const a of page.actions) {
    assert.ok(controls.some(c => c.type === 'button' && c.action === a.id))
    assert.ok(controls.some(c => c.type === 'result' && c.action === a.id && !c.fields.includes('version')))
    const spec = api.operations.find(o => o.id === a.operation)
    if (spec.input.required.includes('version')) {
      assert.equal(a.input.version,'$result.version')
      assert.throws(() => request(a.id), /Missing \$result.version/)
      assert.equal(request(a.id,{},inspected).version,inspected.version)
    }
    for (const v of Object.values(a.input)) {
      if (v.startsWith('$state.')) assert.ok(field(v.slice(7)))
      if (v.startsWith('$result.')) assert.equal(v,'$result.version')
    }
  }
  assert.deepEqual(api.operations.filter(o => o.output.properties.version).map(o => o.id),['inspect'])
})

test('A localized template name is never passed to create, and blank is deliberate', () => {
  const choice = accepts[0].output.items[0]
  assert.deepEqual(request('templates',{templateOffset:20}),{offset:20})
  assert.deepEqual(request('create',{newName:'Blank.pages'}),{name:'Blank.pages',template:'',text:''})
  assert.deepEqual(request('create',{template:choice.id,newName:'月报.pages',newBody:'Overview\n摘要'}),
    {template:choice.id,name:'月报.pages',text:'Overview\n摘要'})
  assert.equal(field('template').action,undefined)
  assert.deepEqual(controls.find(c => c.type === 'result' && c.action === 'templates').fields,['name','id'])
})

test('Replacement rechecks the selected object and full replacement needs an extra choice', () => {
  assert.equal(page.state.part,'summary')
  assert.deepEqual(field('part').options.sort(),['body','item','page','paragraph','placeholder','section','shape','summary'])
  assert.equal(page.state.whole,false)
  assert.equal(field('find').required,true)
  for (const c of controls.filter(c => c.action === 'replaceall')) assert.equal(c.visibleWhen,'whole')
  for (const part of field('replacePart').options) {
    const index = part === 'body' ? 1 : 2
    const draft = {replacePart:part,replaceIndex:index,tag:part === 'placeholder' ? 'month' : '',
      find:'December',replacement:'January',replaceName:'January.pages'}
    assert.deepEqual(request('inspectreplace',draft),{part,index})
    assert.deepEqual(request('replace',draft,inspected),{part,index,version:inspected.version,name:'January.pages',
      tag:draft.tag,find:'December',text:'January'})
    assert.equal(request('replaceall',draft,inspected).whole,false)
    const full = request('replaceall',{...draft,whole:true},inspected)
    assert.equal(full.find,undefined)
    assert.equal(full.whole,true)
    assert.equal(request('replace',{...draft,whole:true},inspected).whole,undefined)
  }
  assert.equal(request('font',{},inspected).size,undefined)
  assert.equal(request('size',{},inspected).font,undefined)
})

test('English fallback, Simplified Chinese and native template labels are complete', () => {
  const native = ['ui.template_default','ui.template_clear','ui.template_next','ui.no_results']
  for (const op of api.operations) {
    for (const key of ['status','state']) {
      for (const value of op.output.properties[key]?.enum ?? []) native.push('ui.'+key+'.'+value)
    }
  }
  native.push('ui.bool.true','ui.bool.false')
  const names = [...JSON.stringify(page).matchAll(/@l10n:([\w.]+)/g)].map(m => m[1])
  for (const key of [...native,...names]) assert.ok(en[key]?.trim() && zh[key]?.trim(),key)
})

test('Bilingual report fields reach the host contract, including all three export formats',
  {skip:!process.env.AIDES_COMPONENT_CLI}, t => {
    const dir = mkdtempSync(join(tmpdir(),'pages-form-'))
    t.after(() => rmSync(dir,{recursive:true,force:true}))
    const values = {
      newName:'月报.pages',newBody:'Report\n月报',copyName:'月报副本.pages',structureName:'Appendix.pages',
      replaceName:'January.pages',whole:true,replaceIndex:2,tag:'month',find:'December',replacement:'January',
      paragraphName:'Summary.pages',paragraphText:'Overview / 概览',styleName:'Heading.pages',font:'Helvetica',
      imageName:'Figures.pages',imagePage:3,tableName:'Progress.pages',tablePage:2,rows:'Item\t进展\nReport\t80%'
    }
    const forms = []
    for (const {id,operation} of page.actions) {
      const drafts = id === 'export' ? ['pdf','word','epub'].map(format => ({
        format,exportName:'月报.'+(format === 'word' ? 'docx' : format)
      })) : [values]
      for (const draft of drafts) {
        const input = request(id,draft,inspected)
        forms.push({connector:'applepages',operation,caller:'view',input,expect:'accept'})
      }
    }
    const file = join(dir,'forms.json')
    writeFileSync(file,JSON.stringify(forms))
    const result = JSON.parse(execFileSync(process.execPath,[process.env.AIDES_COMPONENT_CLI,'test','component',file,'--json']))
    assert.equal(result.cases,forms.length)
  })
