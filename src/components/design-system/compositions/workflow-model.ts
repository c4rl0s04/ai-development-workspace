import type { TaskStatus } from './project';
export const workflowStages: readonly TaskStatus[] = [
  'Backlog',
  'Specification',
  'Pending review',
  'Ready',
  'In progress',
  'Review',
  'Done',
];
export type WorkflowTask = {
  number: number;
  title: string;
  status: TaskStatus;
  category: string;
  dependency?: string;
  onHold?: boolean;
};
export function workflowLane(task: WorkflowTask): string {
  return task.onHold ? 'On Hold' : task.status;
}

/** Display recovery only; never changes a task's authoritative stage. */
export function resolveWorkflowLane(
  tasks: readonly WorkflowTask[],
  requested: string,
  selected?: number | null,
) {
  const selectedTask = tasks.find((task) => task.number === selected);
  if (selectedTask) return workflowLane(selectedTask);
  if (tasks.some((task) => workflowLane(task) === requested)) return requested;
  return (
    [...workflowStages, 'On Hold'].find((lane) =>
      tasks.some((task) => workflowLane(task) === lane),
    ) ?? requested
  );
}
