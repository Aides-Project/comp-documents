import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,cpSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {execFileSync} from 'node:child_process'
import page from '../component/views/editor.json' with {type:'json'}
import api from '../component/connector/documents.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}
import fixture from './fixtures/preview.json' with {type:'json'}

const action=id=>page.actions.find(x=>x.id===id)
const edit=id=>action(id).input.params.edits[0]
const nodes=items=>items.flatMap(item=>[item,...nodes(item.children??[])])
const controls=nodes(page.layout)
const operation=id=>api.operations.find(x=>x.id===id)

test('A selected source drives the outline and linked sections',()=>{
  assert.equal(page.presentationVersion,4)
  assert.equal(page.state.handle,'')
  for(const source of page.dataSources.slice(1)){
    assert.equal(source.input.handle,'$state.handle')
    assert.equal(source.input.params.itemsKey,source.operation)
    const op=operation(source.operation)
    assert.deepEqual(op.availability,['view'])
    assert.deepEqual(op.output.properties.items,op.output.properties.result.properties[source.operation])
  }
  const rows=fixture.document.items
  assert.deepEqual(rows.filter(x=>x.text==='Sprint').map(x=>x.anchor),['p0','p3'])
  assert.equal(rows[1].text,rows[4].text)
  assert.equal(edit('replace').anchor,'$row.anchor')
  assert.equal(edit('replace').find,'$state.find')
  assert.equal(edit('replace').text,'$state.text')
  assert.ok(controls.some(c=>c.arguments?.before==='$state.find' && c.arguments.after==='$state.text'))
})
test('Each edit binds the observed version and the exact selected range',()=>{
  for(const {id,input} of page.actions.filter(x=>x.operation==='edit')){
    assert.equal(input.handle,'$state.handle')
    assert.equal(input.params.version,'$data.document.version')
    if(['header','footer'].includes(id)){
      assert.equal(edit(id).section,'$row.section')
      assert.equal(edit(id).scope,'$row.'+id+'Scope')
    }else assert.equal(edit(id).anchor,'$row.anchor')
  }
  assert.deepEqual(action('image').input.attachments,['$state.png'])
  assert.equal(edit('image').blocks[0].attachment,0)
})
test('Creation and replacement are distinct user actions with host-owned file references',()=>{
  assert.deepEqual(api.operations.filter(op=>!op.effects.includes('read')).map(o=>o.id),['save','overwrite'])
  assert.deepEqual(action('save').input,{directory:'$data.files.directory',name:'$state.name',handle:'$result.file'})
  assert.deepEqual(action('overwrite').input,{handle:'$state.handle',staged:'$result.file'})
  assert.equal(page.state.advanced,false)
  for(const button of controls.filter(c=>c.type==='button'&&c.action==='overwrite'))assert.equal(button.visibleWhen,'advanced')
  for(const id of ['save','overwrite','receipt']){
    assert.ok(controls.some(c=>c.type==='result'&&c.action===id&&c.fields.includes('status')&&c.fields.includes('digest')))
  }
})
test('Complete English and Chinese user-facing labels',()=>{
  assert.deepEqual(Object.keys(en).sort(),Object.keys(zh).sort())
  for(const match of JSON.stringify(page).matchAll(/@l10n:([\w.]+)/g)) assert.ok(en[match[1]] && zh[match[1]])
})
test('An optional locale is discovered and reports fallback without changing the page',{skip:!process.env.AIDES_COMPONENT_CLI},t=>{
  const dir=mkdtempSync(join(tmpdir(),'documents-locales-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  cpSync(new URL('../component/',import.meta.url),dir,{recursive:true})
  writeFileSync(join(dir,'locales/fr.json'),JSON.stringify({'editor.title':'Documents'}))
  const result=JSON.parse(execFileSync(process.execPath,[process.env.AIDES_COMPONENT_CLI,'locales',dir,'--json']))
  assert.equal(result.locales.coverage.fr.translated,1)
  assert.ok(result.locales.coverage.fr.missing.includes('action.save'))
})
