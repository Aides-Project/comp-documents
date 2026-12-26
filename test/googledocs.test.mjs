import {test} from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import manifest from '../component/component.json' with {type:'json'}
import human from '../component/connector/googledocs.json' with {type:'json'}
import agent from '../component/connector/googledocsagent.json' with {type:'json'}
import view from '../component/views/googledocs.json' with {type:'json'}
import copy from '../component/views/docxcopy.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}
import fixtures from './fixtures/contracts-googledocs.json' with {type:'json'}

const flatten=layout=>layout.flatMap(c=>[c,...flatten(c.children??[])])
const controls=flatten(view.layout)
const cli=process.env.AIDES_COMPONENT_CLI

test('The existing installation, local and Apple identities remain independent',()=>{
  assert.equal(manifest.id,'documents')
  assert.equal(manifest.version,'1.3.0')
  assert.equal(manifest.minAidesVersion,'0.8.3')
  assert.deepEqual(manifest.skills.map(x=>x.requires),[['connector:documents'],['connector:applepages'],['connector:googledocsagent']])
  assert.equal(manifest.datasets,undefined)
  for(const legacy of ['editor','pages']){
    const page=JSON.parse(readFileSync(new URL('../component/views/'+legacy+'.json',import.meta.url)))
    assert.ok(flatten(page.layout).some(c=>c.type==='navigation'&&c.target==='googledocs'))
    assert.ok(controls.some(c=>c.type==='navigation'&&c.target===legacy))
    assert.ok(!JSON.stringify(page.actions).includes('googledocs'))
  }
})
test('Each caller has a separate project, operations and resources',()=>{
  assert.deepEqual(agent.operations.map(o=>o.id),['read','preview','commit'])
  for (const [api,id,host,caller] of [[agent,'googledocsagent','docsmcp','agent'],[human,'googledocs','docs','view']]){
    assert.deepEqual(api.connections,[{id,origin:'https://'+host+'.googleapis.com'}])
    for(const op of api.operations){
      assert.deepEqual(op.availability,[caller])
      assert.equal(op.input.additionalProperties,false)
      assert.equal(op.output.additionalProperties,false)
      assert.deepEqual(op.resources,op.id==='create'?undefined:['service'])
      if(op.id==='list')continue
      assert.deepEqual(op.execution.profile,{id})
      assert.equal(op.connection,id)
      assert.equal(op.input.properties.documentId,undefined)
      assert.deepEqual(op.effects,[op.execution.action,'outbound'])
      assert.ok(fixtures.some(f=>f.connector===id&&f.operation===op.id&&f.expect==='accept'))
      assert.ok(fixtures.some(f=>f.connector===id&&f.operation===op.id&&f.expect==='deny'))
    }
  }
})
test('Only an explicit action can read or edit the shared original',()=>{
  assert.equal(view.dataSources,undefined)
  assert.equal(view.refresh,undefined)
  assert.equal(view.chat,undefined)
  const action=id=>view.actions.find(o=>o.id===id)
  const preview=action('preview').input
  assert.deepEqual(action('commit').input,{...preview,review:'$result.review'})
  assert.deepEqual(action('create').input,{title:'$state.title'})
  assert.deepEqual(action('open').input,{})
  assert.ok(!JSON.stringify(view).includes('$result.link'))
  assert.ok(!controls.some(c=>c.fields?.includes('review')))
  const row=controls.find(c=>c.type==='result'&&c.action==='preview')
  for(const key of ['title','id','tab','paragraph','before','after'])assert.ok(row.fields.includes(key))
  const modes=controls.find(c=>c.id==='mode')
  assert.deepEqual(modes.options,human.operations.find(o=>o.id==='preview').input.properties.mode.enum)
  assert.deepEqual(copy.dataSources.map(o=>o.operation),['list'])
  assert.deepEqual(copy.actions.map(o=>o.input),[{directory:'$data.list.directory'}])
})
test('English and Chinese labels cover every new control and setup instruction',()=>{
  for (const locale of [en,zh]){
    for(const match of JSON.stringify([view,copy]).matchAll(/@l10n:([\w.]+)/g)) assert.ok(locale[match[1]]?.trim())
    for(const key of ['googledocs','googledocsagent'])assert.ok(locale['connector.'+key+'.resourceHint'])
  }
})
test('Contracts reject extra targets, automatic callers and missing review values',{skip:!cli},()=>{
  const info=JSON.parse(execFileSync(process.execPath,[cli,'test','component','test/fixtures/contracts-googledocs.json','--json']))
  assert.equal(info.cases,fixtures.length)
})
