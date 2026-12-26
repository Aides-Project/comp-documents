import {test} from 'node:test'
import assert from 'node:assert/strict'
import {cpSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {execFileSync, spawnSync} from 'node:child_process'
import editor from '../component/views/editor.json' with {type:'json'}
import pages from '../component/views/pages.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}
import wordCases from './fixtures/contracts.json' with {type:'json'}
import pagesCases from './fixtures/contracts-pages.json' with {type:'json'}
import preview from './fixtures/preview.json' with {type:'json'}

const cli = process.env.AIDES_COMPONENT_CLI
function scratch(t) {
  const dir = mkdtempSync(join(tmpdir(), 'documents-chat-'))
  t.after(() => rmSync(dir, {recursive:true, force:true}))
  return dir
}
function accepted(cases, id) {
  return structuredClone(cases.find(c => c.operation === id && c.expect === 'accept'))
}

test('Chat uses existing results only and never runs an inspection or a write', () => {
  const outline = ['text','anchor','level','blocked'].map(k => 'result.paragraphs.' + k)
  const file = ['items.status','items.name']
  const changes = ['replace','paragraph','style','table','image','page','section']
  const pagesFields = ['pages','sections','hasBody','paragraphs','tables','images']
  for (const [page,connector,layout,expected] of [
    [editor,'documents','list',{outline,edit:outline.slice(0,2),save:file,overwrite:file,receipt:file}],
    [pages,'applepages','table',{inspect:pagesFields,...Object.fromEntries(changes.map(k => [k,['status','name','state']]))}]
  ]) {
    assert.deepEqual(page.chat,Object.entries(expected).map(([operation,fields]) =>
      ({mode:'summary',connector,operation,layout,fields})))
    for (const copy of [en,zh]) {
      assert.ok(copy['connector.'+connector+'.name'].trim())
      assert.ok(copy[page.emptyState.slice(6)].trim())
    }
  }
  assert.deepEqual(pages.dataSources ?? [],[])
  assert.equal(pages.refresh,undefined)
  for (const copy of [en,zh]) {
    for (const key of ['text','anchor','level','blocked']) {
      assert.equal(copy['field.'+key],copy['column.'+key])
    }
    assert.notEqual(copy['field.text'],copy['field.replacement'])
    assert.equal(new Set(['ok','pending','unknown'].map(k => copy['ui.status.'+k].trim())).size,3)
  }
})

test('Agent fixtures cover duplicate headings, staged changes, receipt ambiguity and Pages review',
  {skip:!cli}, t => {
    const outline = accepted(wordCases,'outline')
    outline.output.result.paragraphs = structuredClone(preview.document.items)
    const empty = structuredClone(outline)
    empty.output.result.paragraphs = []
    const edit = accepted(wordCases,'edit')
    const save = accepted(wordCases,'save')
    edit.input.params.edits = [{type:'replace',anchor:'p4',find:'2026-08-15',text:'2026-09-15'}]
    delete edit.input.attachments
    edit.output = structuredClone(outline.output)
    edit.output.result.version = 'c'.repeat(64)
    edit.output.result.paragraphs[4].text = 'Due: 2026-09-15.'
    edit.output.file = save.input.handle
    const overwrite = accepted(wordCases,'overwrite')
    overwrite.output = save.output
    const rows = [outline,empty,edit,save,overwrite]
    for (const status of ['ok','pending','unknown']) {
      const receipt = accepted(wordCases,'receipt')
      receipt.output = {receipt:receipt.input.receipt,items:[{index:0,status,name:'Copy.docx'}]}
      rows.push(receipt)
    }
    for (const card of pages.chat) {
      rows.push(accepted(pagesCases,card.operation))
    }
    const fixtures = rows.flatMap(row => [
      {...row,caller:'agent'},
      {...row,caller:'automation',expect:'deny'},
      {...row,caller:'agent',output:{...row.output,unexpected:'untrusted'},expect:'deny'}
    ])
    const file = join(scratch(t),'cases.json')
    writeFileSync(file,JSON.stringify(fixtures))
    const result = JSON.parse(execFileSync(process.execPath,[cli,'test','component',file,'--json']))
    assert.equal(result.cases,fixtures.length)
  })

test('CLI rejects cross-source, View-only, undeclared and executable chat declarations', {skip:!cli}, t => {
  const dir = scratch(t)
  cpSync(new URL('../component/',import.meta.url),dir,{recursive:true})
  for (const [patch,code] of [
    [{connector:'documents',operation:'outline',fields:['result.paragraphs.text']},'dependency'],
    [{operation:'open',fields:['status']},'dependency'],
    [{fields:['path']},'chat'],
    [{fields:['pages','script']},'chat'],
    [{input:{part:'body'}},'unknownField']
  ]) {
    const page = structuredClone(pages)
    Object.assign(page.chat[0],patch)
    writeFileSync(join(dir,'views/pages.json'),JSON.stringify(page))
    const check = spawnSync(process.execPath,[cli,'validate',dir,'--json'],{encoding:'utf8'})
    assert.equal(check.status,1)
    const failure = JSON.parse(check.stdout || check.stderr)
    assert.equal(failure.code,code,JSON.stringify(failure))
    assert.match(failure.field,/views\/pages.json.*chat\/0/)
  }
})
