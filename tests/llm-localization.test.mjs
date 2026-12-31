import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { agentWorkflowExamples, workflowRoles, workflowSteps } from '../assets/llm/agent-workflows.ts'
import { agentWorkflowExamplesEn, workflowRolesEn } from '../assets/llm/agent-workflows-en.ts'

test('English workflows preserve the Dutch scenario topology and alternatives', () => {
  assert.deepEqual(Object.keys(workflowRolesEn), Object.keys(workflowRoles))
  assert.deepEqual(agentWorkflowExamplesEn.map(x => x.id), agentWorkflowExamples.map(x => x.id))
  for (const [i, en] of agentWorkflowExamplesEn.entries()) {
    const nl = agentWorkflowExamples[i]
    assert.equal(en.alternative.at, nl.alternative.at)
    for (const route of [false, true]) {
      const expected = workflowSteps(nl, route)
      const actual = workflowSteps(en, route)
      assert.deepEqual(actual.map(s => [s.from, s.to]), expected.map(s => [s.from, s.to]), en.id)
      assert.ok(actual.every(s => s.title && s.detail && s.input && s.output), en.id)
    }
  }
})

test('localized diagrams preserve figure IDs and citation references', () => {
  const nl = JSON.parse(fs.readFileSync(new URL('../assets/llm/visuals.json', import.meta.url), 'utf8'))
  const en = JSON.parse(fs.readFileSync(new URL('../assets/llm/visuals-en.json', import.meta.url), 'utf8'))
  assert.deepEqual(Object.keys(en), Object.keys(nl))
  for (const id of Object.keys(nl)) {
    assert.equal(typeof en[id], 'string')
    const refs = source => [...source.matchAll(/href="#ref-(\d+)"/g)].map(m => m[1])
    const ids = source => [...source.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])
    assert.deepEqual(refs(en[id]), refs(nl[id]), id)
    assert.deepEqual(ids(en[id]), ids(nl[id]), id)
  }
})
