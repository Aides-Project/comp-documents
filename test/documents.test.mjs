import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import api from '../component/connector/documents.json' with {type:'json'}
import cases from './fixtures/contracts.json' with {type:'json'}

test('Only explicit local callers and one scoped resource',()=>{
  for(const op of api.operations){
    assert.deepEqual(op.resources,['source'])
    assert.equal(op.execution.adapter,'host')
    assert.deepEqual(op.availability.filter(c=>!['agent','view'].includes(c)),[])
    if(op.execution.capability==='format'){
      assert.equal(op.execution.profile.id,'docx')
      assert.deepEqual(op.effects,['read'])
    }
  }
})
test('Heading ambiguity must be resolved before a passage is used',()=>{
  const skill=readFileSync(new URL('../component/skills/review/SKILL.md',import.meta.url),'utf8')
  assert.match(skill,/show both anchors/)
  assert.match(skill,/reselect before proceeding/)
  assert.match(skill,/blocked paragraphs/)
})
test('Contract fixtures use the pinned CLI',{skip:!process.env.AIDES_COMPONENT_CLI},()=>{
  const r=JSON.parse(execFileSync(process.execPath,[process.env.AIDES_COMPONENT_CLI,'test','component','test/fixtures/contracts.json','--json']))
  assert.equal(r.cases,cases.length)
})

test('Staging needs document versions for edits and limits inserted images to one',()=>{
  const op=id=>api.operations.find(o=>o.id===id)
  const draft=op('draft').input, edit=op('edit').input
  assert.equal(draft.properties.handle,undefined)
  assert.ok(edit.required.includes('handle'))
  assert.deepEqual(edit.properties.params.required,['version','edits'])
  for(const input of [draft,edit])assert.equal(input.properties.attachments.maxItems,1)
  assert.equal(edit.properties.params.properties.edits.items.properties.scope.minItems,1)
})
