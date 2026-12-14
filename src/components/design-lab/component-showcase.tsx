'use client';
import { LiquiGlass } from '@liqui-design/glass';
import {
  FolderOpen,
  MoreHorizontal,
  Plus,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useRef, useState } from 'react';
import {
  ActivityTimeline,
  ProjectHeader,
  ProjectSwitcher,
  RepositoryIndicator,
  TaskInspector,
  TaskRow,
  TaskStatusIndicator,
} from '../design-system/compositions/project';
import {
  MaterialProvider,
  useMaterialPreference,
} from '../design-system/materials/provider';
import {
  AlertDialog,
  AlertDialogActions,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../design-system/ui/alert-dialog';
import { Button } from '../design-system/ui/button';
import { Checkbox, CheckboxLabel } from '../design-system/ui/checkbox';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '../design-system/ui/context-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogDismiss,
  DialogTitle,
  DialogTrigger,
} from '../design-system/ui/dialog';
import { Input } from '../design-system/ui/input';
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from '../design-system/ui/menu';
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '../design-system/ui/popover';
import {
  Alert,
  Badge,
  Breadcrumbs,
  CompactCard,
  EmptyState,
  IconButton,
  Separator,
  SidebarItem,
  Skeleton,
  Switch,
  Textarea,
} from '../design-system/ui/primitives';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../design-system/ui/select';
import {
  Tabs,
  TabsIndicator,
  TabsList,
  TabsPanel,
  TabsTab,
} from '../design-system/ui/tabs';
import { Toaster, ToastProvider, useToast } from '../design-system/ui/toast';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../design-system/ui/tooltip';
import { projects, tasks } from './fixtures';
import './materials.css';
import './showcase.css';
import { TaskCard } from '../design-system/compositions/workflow';

function ToastExample() {
  const manager = useToast();
  return (
    <Button
      size="sm"
      onClick={() =>
        manager.add({
          title: 'Demo preference changed',
          description: 'Local feedback only. No request was sent.',
        })
      }
    >
      Show toast
    </Button>
  );
}

export function ComponentShowcase() {
  const [material, setMaterial] = useMaterialPreference();
  const [checked, setChecked] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [navigation, setNavigation] = useState('projects');
  const [query, setQuery] = useState('');
  const [projectId, setProjectId] = useState('atlas');
  const [taskNumber, setTaskNumber] = useState<number | null>(null);
  const [notice, setNotice] = useState(
    'All examples are synthetic. No network or persistence.',
  );
  const inspector = useRef<HTMLElement>(null);
  const taskRefs = useRef(new Map<number, HTMLButtonElement>());
  const project = projects.find((p) => p.id === projectId) ?? projects[0];
  const task = tasks[project.id].find((t) => t.number === taskNumber);
  function closeInspector() {
    setTaskNumber(null);
    if (taskNumber !== null) taskRefs.current.get(taskNumber)?.focus();
  }
  return (
    <MaterialProvider material={material}>
      <ToastProvider>
        <TooltipProvider delay={250}>
          <div
            className="workspace-theme lab-scene ws-showcase"
            data-theme="dark"
            data-material={material}
          >
            <div className="lab-backdrop" aria-hidden="true">
              <div />
              <div />
              <div />
            </div>
            <a className="lab-skip" href="#showcase-controls">
              Skip to components
            </a>
            <div className="ws-showcase-content">
              <header className="ws-showcase-header">
                <div>
                  <Breadcrumbs
                    items={[
                      { label: 'Projects prototype', href: '/design-lab' },
                      { label: 'Component system' },
                    ]}
                  />
                  <h1>One workspace. One visual language.</h1>
                  <p>
                    Olive glass chrome, quiet reading surfaces and consistent
                    interaction behavior.
                  </p>
                </div>
                <div className="ws-showcase-material">
                  <label htmlFor="material-control">Material</label>
                  <Select
                    value={material}
                    onValueChange={(value) => {
                      if (
                        value === 'auto' ||
                        value === 'frost' ||
                        value === 'clear'
                      )
                        setMaterial(value);
                    }}
                  >
                    <SelectTrigger id="material-control">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Optical glass</SelectItem>
                      <SelectItem value="frost">Frosted glass</SelectItem>
                      <SelectItem value="clear">Opaque fallback</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </header>
              <nav className="ws-section-nav" aria-label="Component sections">
                {[
                  'Controls',
                  'Navigation',
                  'Feedback',
                  'Data',
                  'Overlays',
                  'Compositions',
                ].map((name) => (
                  <a key={name} href={`#showcase-${name.toLowerCase()}`}>
                    {name}
                  </a>
                ))}
              </nav>
              <p className="ws-showcase-notice" role="status">
                {notice}
              </p>

              <section id="showcase-controls" className="ws-demo-section">
                <div className="ws-section-heading">
                  <h2>Controls</h2>
                  <p>
                    Liqui + Base UI. Flat value controls; glass only where it
                    earns its cost.
                  </p>
                </div>
                <div className="ws-demo-grid">
                  <div className="ws-demo-block">
                    <h3>Actions & states</h3>
                    <div className="ws-demo-row">
                      <Button
                        onClick={() =>
                          setNotice('Glass action selected. Demo only.')
                        }
                      >
                        <Plus size={14} />
                        Glass action
                      </Button>
                      <Button
                        variant="accent"
                        onClick={() =>
                          setNotice('Primary action selected. Demo only.')
                        }
                      >
                        Primary
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() =>
                          setNotice(
                            'Danger variant preview. No destructive action.',
                          )
                        }
                      >
                        Danger
                      </Button>
                      <Button disabled>Unavailable</Button>
                      <IconButton
                        label="Example settings"
                        onClick={() => setNotice('Settings icon activated.')}
                      >
                        <SlidersHorizontal size={17} />
                      </IconButton>
                    </div>
                    <Separator />
                    <Tooltip>
                      <TooltipTrigger className="ws-tooltip-trigger">
                        Focus or hover for help
                      </TooltipTrigger>
                      <TooltipContent>
                        Visible focus and a real Base UI tooltip.
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <div className="ws-demo-block">
                    <h3>Labelled input & textarea</h3>
                    <label className="ws-field-label" htmlFor="sample-project">
                      Project name
                    </label>
                    <Input
                      id="sample-project"
                      defaultValue="Atlas Workspace"
                      glass={{ material: 'clear' }}
                    />
                    <label
                      className="ws-field-label"
                      htmlFor="sample-description"
                    >
                      Description
                    </label>
                    <Textarea
                      id="sample-description"
                      defaultValue="A focused place to plan and build."
                    />
                    <label className="ws-field-label" htmlFor="sample-invalid">
                      Short key · error state
                    </label>
                    <Input
                      id="sample-invalid"
                      defaultValue="AT!"
                      aria-invalid="true"
                      aria-describedby="key-error"
                      glass={{ material: 'clear' }}
                    />
                    <p id="key-error" className="ws-field-error">
                      Example validation: use letters and numbers.
                    </p>
                  </div>
                  <div className="ws-demo-block">
                    <h3>Values & selection</h3>
                    <CheckboxLabel>
                      <Checkbox
                        checked={checked}
                        onCheckedChange={setChecked}
                      />
                      Show repository context
                    </CheckboxLabel>
                    <CheckboxLabel>
                      <Checkbox indeterminate />
                      Mixed selection example
                    </CheckboxLabel>
                    <CheckboxLabel>
                      <Checkbox disabled />
                      Unavailable option
                    </CheckboxLabel>
                    <label
                      className="ws-labelled-switch"
                      htmlFor="example-notifications"
                    >
                      <Switch
                        id="example-notifications"
                        checked={notifications}
                        onCheckedChange={setNotifications}
                      />
                      Local notifications {notifications ? 'on' : 'off'}
                    </label>
                    <span className="ws-field-label">Project selection</span>
                    <ProjectSwitcher
                      projects={projects}
                      value={projectId}
                      onChange={(value) => {
                        setProjectId(value);
                        setTaskNumber(null);
                      }}
                    />
                  </div>
                  <div className="ws-demo-block">
                    <h3>Search & empty results</h3>
                    <Input
                      aria-label="Search component examples"
                      start={<Search size={16} />}
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search synthetic tasks…"
                      glass={{ material: 'clear' }}
                    />
                    {tasks[project.id]
                      .filter((t) =>
                        t.title.toLowerCase().includes(query.toLowerCase()),
                      )
                      .slice(0, 2)
                      .map((t) => (
                        <p className="ws-search-result" key={t.number}>
                          {project.key}-{t.number} · {t.title}
                        </p>
                      ))}
                    {query &&
                      !tasks[project.id].some((t) =>
                        t.title.toLowerCase().includes(query.toLowerCase()),
                      ) && (
                        <EmptyState
                          title="No matching tasks"
                          action={
                            <Button size="sm" onClick={() => setQuery('')}>
                              Clear search
                            </Button>
                          }
                        >
                          Try another title.
                        </EmptyState>
                      )}
                  </div>
                </div>
              </section>

              <section id="showcase-navigation" className="ws-demo-section">
                <div className="ws-section-heading">
                  <h2>Navigation</h2>
                  <p>
                    Menus use menu semantics. Information belongs in popovers.
                  </p>
                </div>
                <div className="ws-demo-grid">
                  <div className="ws-demo-block">
                    <h3>Sidebar items</h3>
                    <SidebarItem
                      selected={navigation === 'projects'}
                      onClick={() => setNavigation('projects')}
                    >
                      <FolderOpen size={17} />
                      Projects
                    </SidebarItem>
                    <SidebarItem
                      selected={navigation === 'attention'}
                      onClick={() => setNavigation('attention')}
                    >
                      <MoreHorizontal size={17} />
                      Needs attention
                    </SidebarItem>
                    <p className="ws-caption">Selected: {navigation}</p>
                  </div>
                  <div className="ws-demo-block">
                    <h3>Tabs</h3>
                    <Tabs defaultValue="tasks">
                      <TabsList aria-label="Example project views">
                        <TabsTab value="tasks">Tasks</TabsTab>
                        <TabsTab value="activity">Activity</TabsTab>
                        <TabsTab value="future" disabled>
                          Board · future
                        </TabsTab>
                        <TabsIndicator />
                      </TabsList>
                      <TabsPanel value="tasks">
                        Task view selected. No workflow transitions.
                      </TabsPanel>
                      <TabsPanel value="activity">
                        Activity view selected. Synthetic presentation only.
                      </TabsPanel>
                    </Tabs>
                  </div>
                  <div className="ws-demo-block">
                    <h3>Breadcrumbs & dropdown</h3>
                    <Breadcrumbs
                      items={[
                        { label: 'Projects', href: '/design-lab' },
                        { label: project.name },
                        { label: 'Task detail' },
                      ]}
                    />
                    <div className="ws-demo-row">
                      <Menu>
                        <MenuTrigger className="ws-plain-control">
                          Project actions <MoreHorizontal size={16} />
                        </MenuTrigger>
                        <MenuContent>
                          <MenuItem
                            onClick={() =>
                              setNotice('Demo: project information selected.')
                            }
                          >
                            Project information
                          </MenuItem>
                          <MenuItem
                            onClick={() =>
                              setNotice(
                                'Demo: copy action selected; clipboard not modified.',
                              )
                            }
                          >
                            Copy reference · demo
                          </MenuItem>
                          <MenuSeparator />
                          <MenuItem disabled>Archive · unavailable</MenuItem>
                        </MenuContent>
                      </Menu>
                    </div>
                  </div>
                  <ContextMenu>
                    <ContextMenuTrigger className="ws-demo-block ws-context-target">
                      <h3>Context menu</h3>
                      <p>
                        Right-click here, or use the keyboard context-menu key.
                      </p>
                      <p className="ws-caption">
                        The dropdown above provides the same actions on touch.
                      </p>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextMenuItem
                        onClick={() =>
                          setNotice('Demo context action selected.')
                        }
                      >
                        Project information
                      </ContextMenuItem>
                      <ContextMenuItem disabled>
                        Archive · unavailable
                      </ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                </div>
              </section>

              <section id="showcase-feedback" className="ws-demo-section">
                <div className="ws-section-heading">
                  <h2>Feedback</h2>
                  <p>
                    Explicit, calm and useful. No simulated network operations.
                  </p>
                </div>
                <div className="ws-demo-grid">
                  <div className="ws-demo-block">
                    <h3>Alerts</h3>
                    <Alert title="Local component preview">
                      Examples never read private workspace data.
                    </Alert>
                    <Alert title="Example conflict" tone="warning">
                      Review the latest revision before saving.
                    </Alert>
                  </div>
                  <div className="ws-demo-block">
                    <h3>Toast & loading shapes</h3>
                    <ToastExample />
                    <div
                      className="ws-loading"
                      role="status"
                      aria-label="Loading state example"
                    >
                      <span>Loading presentation example</span>
                      <Skeleton />
                      <Skeleton className="ws-skeleton-short" />
                    </div>
                    <p className="ws-caption">
                      Static skeletons reserve space without shimmer.
                    </p>
                  </div>
                  <div className="ws-demo-block">
                    <EmptyState
                      title="No projects yet"
                      action={
                        <Button
                          size="sm"
                          onClick={() =>
                            setNotice('Create project action preview only.')
                          }
                        >
                          Create project · demo
                        </Button>
                      }
                    >
                      Your next project starts with a name and a short key.
                    </EmptyState>
                  </div>
                </div>
              </section>

              <section id="showcase-data" className="ws-demo-section">
                <div className="ws-section-heading">
                  <h2>Data presentation</h2>
                  <p>Semantic HTML for readable records; no table framework.</p>
                </div>
                <div className="ws-demo-grid">
                  <div className="ws-demo-block">
                    <h3>Badges & seven status labels</h3>
                    <div className="ws-demo-row">
                      <Badge>Neutral</Badge>
                      <Badge tone="success">Saved</Badge>
                      <Badge tone="warning">Needs review</Badge>
                      <Badge tone="danger">Unavailable</Badge>
                    </div>
                    <div className="ws-status-examples">
                      {(
                        [
                          'Backlog',
                          'Specification',
                          'Pending review',
                          'Ready',
                          'In progress',
                          'Review',
                          'Done',
                        ] as const
                      ).map((status) => (
                        <TaskStatusIndicator key={status} value={status} />
                      ))}
                    </div>
                  </div>
                  <div className="ws-demo-block">
                    <h3>Compact card</h3>
                    <CompactCard title={project.name}>
                      <p>{project.description}</p>
                      <Separator />
                      <RepositoryIndicator repository={project.repo} />
                    </CompactCard>
                  </div>
                  <div className="ws-demo-block ws-demo-wide">
                    <h3>Project table</h3>
                    <div className="ws-table-scroll">
                      <table className="ws-table">
                        <caption>
                          Synthetic projects · table presentation
                        </caption>
                        <thead>
                          <tr>
                            <th scope="col">Project</th>
                            <th scope="col">Key</th>
                            <th scope="col">Repository</th>
                          </tr>
                        </thead>
                        <tbody>
                          {projects.map((p) => (
                            <tr key={p.id}>
                              <th scope="row">{p.name}</th>
                              <td>{p.key}</td>
                              <td>
                                <RepositoryIndicator repository={p.repo} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </section>

              <section id="showcase-overlays" className="ws-demo-section">
                <div className="ws-section-heading">
                  <h2>Overlays & materials</h2>
                  <p>
                    Shared portal styling, focus behavior and opaque fallbacks.
                  </p>
                </div>
                <LiquiGlass
                  className="ws-demo-toolbar"
                  radius={19}
                  contentClassName="ws-demo-row"
                >
                  <span>Liquid Glass toolbar</span>
                  <Popover>
                    <PopoverTrigger className="ws-plain-control">
                      Project context
                    </PopoverTrigger>
                    <PopoverContent className="lab-popup">
                      <PopoverTitle>One reading surface</PopoverTitle>
                      <PopoverDescription>
                        Glass belongs to the tools. Dense text remains stable
                        and legible.
                      </PopoverDescription>
                    </PopoverContent>
                  </Popover>
                  <Dialog>
                    <DialogTrigger className="ws-plain-control">
                      Open dialog
                    </DialogTrigger>
                    <DialogContent>
                      <DialogTitle>Project information</DialogTitle>
                      <DialogDescription>
                        This is a reusable Liqui dialog. Escape dismisses it and
                        focus returns to its trigger.
                      </DialogDescription>
                      <DialogDismiss />
                      <label className="ws-field-label" htmlFor="dialog-name">
                        Name
                      </label>
                      <Input
                        id="dialog-name"
                        defaultValue={project.name}
                        glass={{ material: 'clear' }}
                      />
                    </DialogContent>
                  </Dialog>
                  <AlertDialog>
                    <AlertDialogTrigger className="ws-plain-control">
                      Reset demo preferences
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogTitle>
                        Reset local preferences?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        Only this showcase state changes. No project, task or
                        database record is affected.
                      </AlertDialogDescription>
                      <AlertDialogActions>
                        <AlertDialogClose className="ws-plain-control">
                          Keep preferences
                        </AlertDialogClose>
                        <AlertDialogClose
                          className="ws-plain-control"
                          onClick={() => {
                            setChecked(false);
                            setNotifications(false);
                            setNotice('Demo preferences reset locally.');
                          }}
                        >
                          Reset demo
                        </AlertDialogClose>
                      </AlertDialogActions>
                    </AlertDialogContent>
                  </AlertDialog>
                </LiquiGlass>
              </section>

              <section id="showcase-compositions" className="ws-demo-section">
                <div className="ws-section-heading">
                  <h2>Application compositions</h2>
                  <p>
                    <a href="/design-lab/kanban">
                      Open conceptual workflow board →
                    </a>
                  </p>
                  <div style={{ maxWidth: 320 }}>
                    <TaskCard
                      task={tasks.atlas[0]}
                      identifier="ATL-24"
                      selected={taskNumber === 24}
                      onSelect={() => {
                        setTaskNumber(24);
                        requestAnimationFrame(() => inspector.current?.focus());
                      }}
                      buttonRef={(node) => {
                        if (node) taskRefs.current.set(24, node);
                      }}
                    />
                  </div>
                  <p>
                    The same components used by the approved Projects screen.
                    All records below are synthetic.
                  </p>
                </div>
                <div className="ws-composition-example">
                  <ProjectHeader
                    project={project}
                    actions={<Badge>Presentation only</Badge>}
                  />
                  <RepositoryIndicator repository={project.repo} />
                  <Separator />
                  <div className={`lab-content ${task ? 'has-inspector' : ''}`}>
                    <div className="lab-task-surface">
                      {tasks[project.id].slice(0, 3).map((t) => (
                        <TaskRow
                          key={t.number}
                          identifier={`${project.key}-${t.number}`}
                          title={t.title}
                          category={t.category}
                          status={t.status}
                          selected={taskNumber === t.number}
                          buttonRef={(node) => {
                            if (node) taskRefs.current.set(t.number, node);
                            else taskRefs.current.delete(t.number);
                          }}
                          onSelect={() => {
                            setTaskNumber(t.number);
                            requestAnimationFrame(() =>
                              inspector.current?.focus(),
                            );
                          }}
                        />
                      ))}
                    </div>
                    {task && (
                      <TaskInspector
                        panelRef={inspector}
                        identifier={`${project.key}-${task.number}`}
                        title={task.title}
                        description={task.description}
                        status={task.status}
                        onClose={closeInspector}
                      >
                        <section>
                          <h3>Repository</h3>
                          <RepositoryIndicator repository={project.repo} />
                        </section>
                        <section>
                          <h3>Activity · illustrative</h3>
                          <ActivityTimeline
                            events={[
                              {
                                id: 'selected',
                                label: 'Task selected',
                                detail: 'Local component example',
                              },
                              {
                                id: 'context',
                                label: 'Context reviewed',
                                detail:
                                  'Synthetic activity, no persisted event',
                              },
                            ]}
                          />
                        </section>
                      </TaskInspector>
                    )}
                  </div>
                </div>
              </section>
              <footer className="ws-showcase-footer">
                Local-only design system foundation · No production pages
                changed.
              </footer>
            </div>
            <Toaster />
          </div>
        </TooltipProvider>
      </ToastProvider>
    </MaterialProvider>
  );
}
