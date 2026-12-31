import test from 'node:test'
import assert from 'node:assert/strict'
import { agentWorkflowExamples, workflowRoles, workflowSteps } from '../assets/llm/agent-workflows.ts'

test('all eight scenarios and their alternative routes are traversable', () => {
  assert.deepEqual(agentWorkflowExamples.map(x => x.id), ['appointment','web','pdf','spreadsheet','code','image','memory','research'])
  for (const example of agentWorkflowExamples) {
    assert.ok(example.label && example.subtitle && example.prompt && example.insight)
    assert.ok(example.alternative.at > 0 && example.alternative.at < example.steps.length, example.id)
    const normal = workflowSteps(example)
    const alternative = workflowSteps(example, true)
    assert.ok(normal.length >= 5 && alternative.length >= 4, example.id)
    assert.deepEqual(alternative.slice(0, example.alternative.at), normal.slice(0, example.alternative.at))
    assert.notDeepEqual(alternative[example.alternative.at], normal[example.alternative.at])
    for (const route of [normal, alternative]) {
      assert.equal(route[0].from, 'person')
      assert.equal(route.at(-1).to, 'person')
      for (const step of route) {
        assert.ok(Object.hasOwn(workflowRoles, step.from) && Object.hasOwn(workflowRoles, step.to), example.id)
        assert.ok(step.title && step.detail && step.input && step.output, example.id)
      }
    }
  }
})
