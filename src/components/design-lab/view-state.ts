import { projects } from './fixtures';
import { workflowStages } from '../design-system/compositions/workflow-model';

export type LabViewState = {
  projectId: string;
  attention: boolean;
  lane: string;
};
export function readLabView(
  params: Pick<URLSearchParams, 'get'>,
): LabViewState {
  const candidate = params.get('project');
  const projectId = projects.some((project) => project.id === candidate)
    ? (candidate ?? 'atlas')
    : 'atlas';
  const stage = params.get('stage');
  return {
    projectId,
    attention: params.get('filter') === 'attention',
    lane:
      stage && [...workflowStages, 'On Hold'].includes(stage)
        ? stage
        : 'Backlog',
  };
}
export function labViewHref(
  path: '/design-lab' | '/design-lab/kanban',
  state: LabViewState,
) {
  const params = new URLSearchParams({ project: state.projectId });
  if (state.attention) params.set('filter', 'attention');
  params.set('stage', state.lane);
  return `${path}?${params}`;
}
