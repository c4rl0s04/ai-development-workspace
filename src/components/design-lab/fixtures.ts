// Explicitly synthetic: this module has no application service or provider imports.
export const projects = [
  {
    id: 'atlas',
    name: 'Atlas Workspace',
    key: 'ATL',
    repo: 'example/atlas-workspace',
    description: 'A quieter place to build ambitious software.',
    color: '#b8c8dc',
  },
  {
    id: 'orbit',
    name: 'Orbit CLI',
    key: 'ORB',
    repo: 'example/orbit-cli',
    description: 'Small tools. Thoughtful developer experiences.',
    color: '#c1bbd4',
  },
] as const;
export type LabTask = {
  number: number;
  title: string;
  status:
    | 'Backlog'
    | 'Specification'
    | 'Pending review'
    | 'Ready'
    | 'In progress'
    | 'Review'
    | 'Done';
  category: string;
  description: string;
  dependency?: string;
  onHold?: boolean;
};
export const tasks: Record<string, LabTask[]> = {
  atlas: [
    {
      number: 24,
      title: 'Give every project a clear sense of place',
      status: 'In progress',
      category: 'Interface',
      description:
        'Bring project identity, repository context and the next useful action into one focused workspace. Keep the reading surface calm; let the tools float above it.',
      dependency: 'ATL-18 · Establish project identity',
    },
    {
      number: 23,
      title: 'Preserve context when opening a task',
      status: 'Ready',
      category: 'Experience',
      description:
        'Open task details alongside the list so that selecting another task never loses your place.',
    },
    {
      number: 22,
      title: 'Define the specification review contract',
      status: 'Pending review',
      category: 'Architecture',
      description:
        'Describe the evidence a human needs before approving a versioned specification. This sample does not implement approvals.',
    },
    {
      number: 21,
      title: 'Handle interrupted saves with confidence',
      status: 'Backlog',
      category: 'Reliability',
      description:
        'Retain input and reconcile the previous outcome before offering another create attempt.',
    },
    {
      number: 20,
      title: 'Document repository association boundaries',
      status: 'Specification',
      category: 'Architecture',
      description:
        'Clarify what a repository URL means before a future GitHub App integration.',
    },
    {
      number: 19,
      title: 'Make keyboard focus easy to follow',
      status: 'Review',
      category: 'Accessibility',
      description:
        'Review focus order, visible outlines, dialog dismissal and returning focus to the original trigger.',
    },
    {
      number: 18,
      title: 'Establish project identity',
      status: 'Done',
      category: 'Interface',
      description:
        'A compact project mark, immutable short key and legible repository reference.',
    },
    {
      number: 17,
      onHold: true,
      title: 'Design empty states with a useful next step',
      status: 'Backlog',
      category: 'Experience',
      description:
        'Explain what belongs here and offer one useful next action.',
    },
  ],
  orbit: [
    {
      number: 6,
      title: 'Improve command discovery',
      status: 'Backlog',
      category: 'Experience',
      description:
        'Group related commands and provide concise examples in the local CLI help.',
    },
    {
      number: 5,
      title: 'Write installation troubleshooting notes',
      status: 'Ready',
      category: 'Documentation',
      description:
        'Document common local installation failures with actionable recovery steps.',
    },
    {
      number: 4,
      title: 'Review terminal output contrast',
      status: 'Review',
      category: 'Accessibility',
      description:
        'Check useful output remains readable without ANSI colour support.',
    },
  ],
};
export function matchingTasks(
  projectId: string,
  query: string,
  attention: boolean,
) {
  const project = projects.find((item) => item.id === projectId) ?? projects[0];
  return tasks[project.id].filter(
    (task) =>
      (!attention || ['Pending review', 'Review'].includes(task.status)) &&
      `${project.key}-${task.number} ${task.title} ${task.category}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
}
