import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import manifest from '../component/component.json' with {type:'json'}
import pages from '../component/connector/applepages.json' with {type:'json'}
import cases from './fixtures/contracts-pages.json' with {type:'json'}

const routes = {
  templates: 'read', inspect: 'read', create: 'create', open: 'execute',
  savecopy: 'create', export: 'create', replace: 'update', paragraph: 'update',
  style: 'update', table: 'update', image: 'update', page: 'update', section: 'update'
}

test('Pages has its own resource, exact effects and no automatic callers', () => {
  assert.equal(manifest.minAidesVersion, '0.8.3')
  assert.deepEqual(manifest.connectors.map(c => c.id), ['documents', 'applepages', 'googledocs', 'googledocsagent'])
  assert.deepEqual(manifest.skills.find(s => s.id === 'pages').requires, ['connector:applepages'])
  assert.deepEqual(manifest.skills.find(s => s.id === 'review').requires, ['connector:documents'])
  assert.deepEqual(Object.keys(pages).sort(), ['operations', 'resources'])
  assert.deepEqual(pages.resources, [{id:'apple', type:'resource'}])
  assert.deepEqual(pages.operations.map(op => op.id).sort(), Object.keys(routes).sort())
  for (const {id, resources, availability, effects, execution, input, output} of pages.operations) {
    assert.deepEqual(resources, ['apple'])
    assert.deepEqual(availability, id === 'open' ? ['view'] : ['view','agent'])
    const action = routes[id]
    assert.deepEqual(execution, {adapter:'host',capability:'apple',version:1,profile:{id:'apple.pages'},action})
    const access = id === 'create' ? ['create'] : ['read']
    if (id !== 'create' && ['update','create'].includes(action)) access.push(action)
    assert.deepEqual(effects, [...access,'execute'])
    assert.equal(input.additionalProperties, false)
    assert.equal(output.additionalProperties, false)
    assert.equal(input.required.includes('version'), !['templates','create','inspect'].includes(id))
    assert.equal(input.required.includes('name'), !['templates','open','inspect'].includes(id))
    if (input.required.includes('name')) {
      assert.deepEqual(output.properties.status.enum, ['verified'])
      assert.ok(output.required.includes('state'))
    }
    assert.ok(cases.some(row => row.operation === id && row.expect === 'accept'))
    assert.ok(cases.some(row => row.operation === id && row.expect === 'deny'))
  }
})

test('Pages does not request original replacement or implicit cross-binding access', () => {
  const skill = readFileSync(new URL('../component/skills/pages/SKILL.md', import.meta.url),'utf8')
  assert.match(skill, /version from that inspection/)
  assert.match(skill, /separate authorization/)
  assert.match(skill, /Never automatically retry/)
  assert.match(skill, /never remote visibility/)
  assert.match(skill, /Never close a user's windows/)
})

test('The workflow CLI verifies all Pages fixtures', {skip:!process.env.AIDES_COMPONENT_CLI}, () => {
  const result = JSON.parse(execFileSync(process.execPath, [
    process.env.AIDES_COMPONENT_CLI, 'test','component','test/fixtures/contracts-pages.json','--json'
  ]))
  assert.equal(result.cases, cases.length)
})
