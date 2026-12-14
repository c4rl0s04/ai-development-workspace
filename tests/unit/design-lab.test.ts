import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  matchingTasks,
  projects,
} from '../../src/components/design-lab/fixtures';

test('synthetic design lab selection and search stay project-local', () => {
  assert.equal(projects.length, 2);
  assert.equal(matchingTasks('atlas', 'ATL-24', false)[0]?.number, 24);
  assert.equal(matchingTasks('atlas', 'ORB-6', false).length, 0);
  assert.equal(matchingTasks('orbit', 'installation', false)[0]?.number, 5);
  assert.equal(matchingTasks('atlas', '', true).length, 2);
  assert.equal(matchingTasks('atlas', 'no such task', false).length, 0);
  assert.equal(matchingTasks('atlas', 'a11y', false).length, 0);
});

test('conceptual board projects holds separately without changing underlying stage', async () => {
  const { workflowLane, workflowStages } = await import(
    '../../src/components/design-system/compositions/workflow-model'
  );
  const { tasks } = await import('../../src/components/design-lab/fixtures');
  assert.equal(workflowStages.length, 7);
  assert.equal(new Set(workflowStages).size, 7);
  const held = tasks.atlas.find((task) => task.onHold);
  assert.ok(held);
  assert.equal(held.status, 'Backlog');
  assert.equal(workflowLane(held), 'On Hold');
  assert.equal(
    tasks.atlas.filter((task) => workflowLane(task) === 'On Hold').length,
    1,
  );
  assert.equal(workflowLane(tasks.atlas[0]), 'In progress');
});

test('shareable lab URLs preserve only validated project, filter and stage', async () => {
  const { readLabView, labViewHref } = await import(
    '../../src/components/design-lab/view-state'
  );
  const state = readLabView(
    new URLSearchParams('project=orbit&filter=attention&stage=Review'),
  );
  assert.deepEqual(state, {
    projectId: 'orbit',
    attention: true,
    lane: 'Review',
  });
  const href = labViewHref('/design-lab/kanban', state);
  assert.deepEqual(
    readLabView(new URL(href, 'http://localhost').searchParams),
    state,
  );
  assert.deepEqual(
    readLabView(
      new URLSearchParams(
        'project=unknown&filter=anything&stage=arbitrary&owner=spoof',
      ),
    ),
    { projectId: 'atlas', attention: false, lane: 'Backlog' },
  );
  assert.ok(!href.includes('owner'));
});

test('mobile lane recovery never changes stages or duplicates held tasks', async () => {
  const { resolveWorkflowLane, workflowLane } = await import(
    '../../src/components/design-system/compositions/workflow-model'
  );
  const { tasks } = await import('../../src/components/design-lab/fixtures');
  const attention = matchingTasks('orbit', '', true);
  assert.equal(resolveWorkflowLane(attention, 'Backlog'), 'Review');
  assert.equal(resolveWorkflowLane(tasks.atlas, 'Backlog', 17), 'On Hold');
  assert.equal(resolveWorkflowLane(tasks.atlas, 'Ready'), 'Ready');
  assert.equal(resolveWorkflowLane([], 'Done'), 'Done');
  assert.equal(
    tasks.atlas.filter((task) => workflowLane(task) === 'Backlog').length,
    1,
  );
  assert.equal(
    tasks.atlas.filter((task) => task.status === 'Backlog').length,
    2,
  );
  assert.equal(
    new Set(tasks.atlas.map((task) => task.number)).size,
    tasks.atlas.length,
  );
});
