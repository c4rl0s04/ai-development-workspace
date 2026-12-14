'use client';

import { LiquiGlass } from '@liqui-design/glass';
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  FolderOpen,
  GitBranch,
  Layers2,
  Columns3,
  MoreHorizontal,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { readLabView, labViewHref, type LabViewState } from './view-state';
import {
  resolveWorkflowLane,
  workflowLane,
} from '../design-system/compositions/workflow-model';
import {
  ActivityTimeline,
  ProjectHeader,
  ProjectSwitcher,
  RepositoryIndicator,
  TaskInspector,
  TaskRow,
} from '../design-system/compositions/project';
import {
  MaterialProvider,
  useMaterialPreference,
} from '../design-system/materials/provider';
import { Button } from '../design-system/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogDismiss,
  DialogTitle,
} from '../design-system/ui/dialog';
import { Input } from '../design-system/ui/input';
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from '../design-system/ui/menu';
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '../design-system/ui/popover';
import { SidebarItem } from '../design-system/ui/primitives';
import { matchingTasks, projects } from './fixtures';
import { WorkflowBoard } from '../design-system/compositions/workflow';
import './materials.css';

export function DesignLab({ view = 'list' }: { view?: 'list' | 'board' }) {
  const board = view === 'board';
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const viewState = readLabView(searchParams);
  const { projectId, attention } = viewState;
  function updateView(patch: Partial<LabViewState>, replace = false) {
    const next = { ...viewState, ...patch };
    const href = labViewHref(
      pathname === '/design-lab/kanban' ? '/design-lab/kanban' : '/design-lab',
      next,
    );
    window.history[replace ? 'replaceState' : 'pushState'](null, '', href);
  }
  function setAttention(value: boolean) {
    setSelected(null);
    updateView({ attention: value });
  }
  const [selected, setSelected] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [material, setMaterial] = useMaterialPreference();
  const [notice, setNotice] = useState('');
  const [draft, setDraft] = useState('');
  const rowRefs = useRef(new Map<number, HTMLButtonElement>());
  const inspector = useRef<HTMLElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const searchTrigger = useRef<HTMLButtonElement>(null);
  const searchButtons = useRef(new Map<number, HTMLButtonElement>());
  const searchSelection = useRef(false);
  const taskList = useRef<HTMLElement>(null);
  const project = projects.find((item) => item.id === projectId) ?? projects[0];
  const visibleTasks = matchingTasks(projectId, '', attention);
  const searchResults = matchingTasks(projectId, query, false);
  const task = matchingTasks(projectId, '', false).find(
    (item) => item.number === selected,
  );

  const lane = resolveWorkflowLane(visibleTasks, viewState.lane, selected);
  useEffect(() => {
    const restoreNavigation = () => setSelected(null);
    window.addEventListener('popstate', restoreNavigation);
    return () => window.removeEventListener('popstate', restoreNavigation);
  }, []);
  useEffect(() => {
    if (board && lane !== viewState.lane) {
      const href = labViewHref('/design-lab/kanban', {
        projectId,
        attention,
        lane,
      });
      window.history.replaceState(null, '', href);
    }
  }, [board, lane, viewState.lane, projectId, attention]);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        if (createOpen) return;
        event.preventDefault();
        setQuery('');
        setSearchOpen((value) => !value);
      }
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [createOpen]);

  function selectTask(number: number) {
    setSelected(number);
    const item = visibleTasks.find((task) => task.number === number);
    if (board && item) updateView({ lane: workflowLane(item) }, true);
    requestAnimationFrame(() => inspector.current?.focus());
  }
  function closeInspector() {
    setSelected(null);
    const origin =
      selected === null ? undefined : rowRefs.current.get(selected);
    (origin ?? taskList.current)?.focus();
  }

  function openSearchResult(number: number) {
    searchSelection.current = true;
    const item = searchResults.find((task) => task.number === number);
    updateView(
      { attention: false, ...(item ? { lane: workflowLane(item) } : {}) },
      true,
    );
    setSelected(number);
    setSearchOpen(false);
  }
  return (
    <MaterialProvider material={material}>
      <div
        className="workspace-theme lab-scene"
        data-theme="dark"
        data-material={material}
      >
        <a className="lab-skip" href="#lab-tasks">
          Skip to tasks
        </a>
        <div className="lab-backdrop" aria-hidden="true">
          <div />
          <div />
          <div />
        </div>
        <div className="lab-workbench">
          <LiquiGlass
            className="lab-sidebar"
            material={material === 'auto' ? 'frost' : material}
            radius={26}
            frost={0.68}
            contentClassName="lab-sidebar-content"
          >
            <div className="lab-brand">
              <span className="lab-monogram">
                <Layers2 size={20} />
              </span>
              <span>
                Workspace<small>Design lab / M1.2.3</small>
              </span>
            </div>
            <div className="lab-project-switch">
              <span id="lab-project-label">Project</span>
              <ProjectSwitcher
                projects={projects}
                value={projectId}
                onChange={(value) => {
                  updateView({ projectId: value });
                  setSelected(null);
                  setQuery('');
                }}
              />
            </div>
            <nav aria-label="Design lab navigation" className="lab-navigation">
              <Link
                className="ws-lab-route"
                href={labViewHref(
                  board ? '/design-lab' : '/design-lab/kanban',
                  viewState,
                )}
              >
                <Columns3 size={17} />
                {board ? 'Project list' : 'Workflow board'}
                <ChevronRight size={14} />
              </Link>
              <SidebarItem
                selected={!attention}
                onClick={() => setAttention(false)}
              >
                <FolderOpen size={17} />
                {board ? 'All stages' : 'Project tasks'}
                <span>{matchingTasks(projectId, '', false).length}</span>
              </SidebarItem>
              <SidebarItem
                selected={attention}
                aria-label="Needs attention"
                onClick={() => setAttention(true)}
              >
                <Layers2 size={17} />
                Attention
                <span>{matchingTasks(projectId, '', true).length}</span>
              </SidebarItem>
            </nav>
            <div className="lab-sidebar-bottom">
              <span className="lab-avatar">D</span>
              <div>
                Local demonstration<small>No connected services</small>
              </div>
              <span className="lab-local-dot" />
            </div>
          </LiquiGlass>

          <main className="lab-main">
            <div className="lab-topline">
              <span>
                Projects <ChevronRight size={12} />{' '}
                <strong>{project.name}</strong>
              </span>
              <a className="lab-demo-label" href="/design-lab/components">
                Component library <ArrowUpRight size={12} />
              </a>
            </div>
            <ProjectHeader
              project={project}
              actions={
                <Button
                  className="lab-primary-action"
                  variant="accent"
                  size="sm"
                  onClick={() => setCreateOpen(true)}
                >
                  <Plus size={14} />
                  New task
                </Button>
              }
            />
            <div className="lab-context">
              <RepositoryIndicator repository={project.repo} />
              <span>
                {board
                  ? 'Conceptual workflow · No transitions or execution'
                  : 'Local design lab · Synthetic data'}
              </span>
            </div>
            <div className="lab-toolbar-wrap">
              <LiquiGlass
                className="lab-toolbar"
                radius={19}
                blur={1}
                refraction={75}
                bezel={18}
                contentClassName="lab-toolbar-content"
              >
                <div className="lab-toolbar-title">
                  <FolderOpen size={16} />
                  <strong>
                    {attention
                      ? 'Needs attention'
                      : board
                        ? 'Workflow'
                        : 'All tasks'}
                  </strong>
                  <span>{visibleTasks.length}</span>
                </div>
                <div className="lab-toolbar-actions">
                  <button
                    type="button"
                    className="lab-tool lab-search-trigger"
                    aria-label="Search tasks"
                    ref={searchTrigger}
                    onClick={() => {
                      setQuery('');
                      setSearchOpen(true);
                    }}
                  >
                    <Search size={16} />
                    <span>Search</span>
                    <kbd>⌘ K</kbd>
                  </button>
                  <Popover>
                    <PopoverTrigger
                      className="lab-tool"
                      aria-label="Material and display settings"
                    >
                      <SlidersHorizontal size={16} />
                    </PopoverTrigger>
                    <PopoverContent align="end" className="lab-popup">
                      <PopoverTitle>Material & display</PopoverTitle>
                      <PopoverDescription>
                        Real Liqui rendering tiers. No data or network changes.
                      </PopoverDescription>
                      <div className="lab-options">
                        {(['auto', 'frost', 'clear'] as const).map((tier) => (
                          <button
                            type="button"
                            key={tier}
                            onClick={() => setMaterial(tier)}
                            aria-pressed={material === tier}
                          >
                            {tier === 'auto'
                              ? 'Optical glass'
                              : tier === 'frost'
                                ? 'Frosted glass'
                                : 'Reduced transparency'}
                            {material === tier && <Check size={15} />}
                          </button>
                        ))}
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </LiquiGlass>
            </div>

            <div className="lab-feedback" role="status">
              {notice}
            </div>
            <div
              className={`lab-content ${board ? 'lab-board-layout' : ''} ${task ? 'has-inspector' : ''}`}
            >
              {board ? (
                <WorkflowBoard
                  tasks={visibleTasks}
                  projectKey={project.key}
                  selected={selected}
                  onSelect={selectTask}
                  buttonRef={(number, node) => {
                    if (node) rowRefs.current.set(number, node);
                    else rowRefs.current.delete(number);
                  }}
                  lane={lane}
                  onLaneChange={(value) => {
                    setSelected(null);
                    updateView({ lane: value });
                  }}
                  listRef={taskList}
                />
              ) : (
                <section
                  className="lab-task-surface"
                  ref={taskList}
                  aria-label="Project tasks"
                  id="lab-tasks"
                  tabIndex={-1}
                >
                  <div className="lab-list-heading">
                    <span>Task</span>
                    <span>Status</span>
                  </div>
                  <div className="lab-task-list">
                    {visibleTasks.map((item) => (
                      <TaskRow
                        key={item.number}
                        identifier={`${project.key}-${item.number}`}
                        title={item.title}
                        category={`${item.category}${item.onHold ? ' · On Hold' : ''}`}
                        status={item.status}
                        selected={selected === item.number}
                        onSelect={() => selectTask(item.number)}
                        buttonRef={(node) => {
                          if (node) rowRefs.current.set(item.number, node);
                          else rowRefs.current.delete(item.number);
                        }}
                      />
                    ))}
                  </div>
                  {!visibleTasks.length && (
                    <div className="lab-empty">
                      <Search size={25} />
                      <h2>No matching tasks</h2>
                      <p>Try a title, task key or category.</p>
                      <button
                        type="button"
                        onClick={() => {
                          setQuery('');
                          setAttention(false);
                        }}
                      >
                        Clear filters
                      </button>
                    </div>
                  )}
                  <div className="lab-list-footer">
                    <span>{visibleTasks.length} synthetic tasks</span>
                    <span>
                      {task ? 'Task details open' : 'Select a task to inspect'}{' '}
                      <ChevronRight size={12} />
                    </span>
                  </div>
                </section>
              )}
              {task ? (
                <TaskInspector
                  panelRef={inspector}
                  identifier={`${project.key}-${task.number}`}
                  title={task.title}
                  status={task.status}
                  description={task.description}
                  onClose={closeInspector}
                  actions={
                    <Menu>
                      <MenuTrigger
                        className="lab-tool"
                        aria-label="Task actions"
                      >
                        <MoreHorizontal size={17} />
                      </MenuTrigger>
                      <MenuContent align="end">
                        <MenuItem
                          onClick={() =>
                            setNotice(
                              `Reference: ${project.key}-${task.number} · ${task.title}. No task changed.`,
                            )
                          }
                        >
                          Show task reference
                        </MenuItem>
                        <MenuItem disabled>
                          Start agent · not implemented
                        </MenuItem>
                      </MenuContent>
                    </Menu>
                  }
                >
                  {' '}
                  {task.onHold && (
                    <p className="lab-dependency">
                      On Hold · underlying stage: {task.status}
                    </p>
                  )}
                  <dl>
                    <div>
                      <dt>Project</dt>
                      <dd>
                        <span
                          className="lab-small-mark"
                          style={{ background: project.color }}
                        />
                        {project.name}
                      </dd>
                    </div>
                    <div>
                      <dt>Category</dt>
                      <dd>{task.category}</dd>
                    </div>
                    <div>
                      <dt>Repository</dt>
                      <dd>
                        <GitBranch size={13} />
                        {project.repo}
                      </dd>
                    </div>
                  </dl>
                  <section>
                    <h3>Dependencies</h3>
                    <p className="lab-dependency">
                      <GitBranch size={14} />
                      {task.dependency ?? 'No dependencies in this sample'}
                    </p>
                  </section>
                  <section>
                    <h3>
                      Activity <span>Illustrative</span>
                    </h3>
                    <ActivityTimeline
                      events={[
                        {
                          id: 'refined',
                          label: 'Task context refined',
                          detail: 'Design example · Today, 10:42',
                        },
                        {
                          id: 'added',
                          label: `Added to ${project.name}`,
                          detail: 'Design example · Yesterday',
                        },
                      ]}
                    />
                  </section>
                  <div className="lab-inspector-note">
                    <Sparkles size={15} />
                    <p>
                      Agent execution and approvals are outside this prototype.
                    </p>
                  </div>
                </TaskInspector>
              ) : board ? (
                <aside
                  className="ws-inspector-placeholder"
                  aria-label="Task details"
                >
                  <h2>Task details</h2>
                  <p>Select a task to inspect its context.</p>
                  <small>The board stays in place.</small>
                </aside>
              ) : null}
            </div>
            <footer className="lab-statusbar">
              <span>Local-only prototype · No connected services</span>
              <Link href="/design-lab/components">Component library</Link>
            </footer>
          </main>
        </div>

        <Dialog
          open={searchOpen}
          onOpenChange={setSearchOpen}
          onOpenChangeComplete={(open) => {
            if (!open) {
              if (searchSelection.current) inspector.current?.focus();
              else searchTrigger.current?.focus();
              searchSelection.current = false;
            }
          }}
        >
          <DialogContent
            className="lab-search-dialog"
            initialFocus={searchInput}
            finalFocus={false}
          >
            <DialogTitle>Find in {project.name}</DialogTitle>
            <DialogDescription>
              Search this project. Use ↓ to browse, Enter to open, Esc to close.
            </DialogDescription>
            <DialogDismiss />
            <div className="lab-search-field">
              <Search size={18} />
              <Input
                glass={{ material: 'clear' }}
                ref={searchInput}
                aria-label="Search synthetic tasks"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search tasks…"
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                    event.preventDefault();
                    const next =
                      event.key === 'ArrowDown'
                        ? searchResults[0]
                        : searchResults.at(-1);
                    if (next) searchButtons.current.get(next.number)?.focus();
                  }
                  if (event.key === 'Enter' && searchResults[0]) {
                    event.preventDefault();
                    openSearchResult(searchResults[0].number);
                  }
                }}
              />
              <kbd>Esc</kbd>
            </div>
            <div className="lab-search-results">
              {searchResults.map((item, index) => (
                <button
                  key={item.number}
                  type="button"
                  ref={(node) => {
                    if (node) searchButtons.current.set(item.number, node);
                    else searchButtons.current.delete(item.number);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                      event.preventDefault();
                      const next =
                        searchResults[
                          index + (event.key === 'ArrowDown' ? 1 : -1)
                        ];
                      if (next) searchButtons.current.get(next.number)?.focus();
                      else searchInput.current?.focus();
                    }
                  }}
                  onClick={() => openSearchResult(item.number)}
                >
                  <span>
                    {project.key}-{item.number}
                  </span>
                  {item.title}
                  <ArrowUpRight size={14} />
                </button>
              ))}
              {!searchResults.length && (
                <p>No matching tasks. Try another search.</p>
              )}
            </div>
            <button
              type="button"
              className="lab-inline-button"
              onClick={() => {
                setQuery('');
                setSearchOpen(false);
              }}
            >
              Clear search & close
            </button>
          </DialogContent>
        </Dialog>
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogContent className="lab-create-dialog">
            <DialogTitle>Sketch a new task</DialogTitle>
            <DialogDescription>
              Local interaction demo. This does not create a record or call an
              API.
            </DialogDescription>
            <DialogDismiss />
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setNotice(
                  `Previewed “${draft.trim()}”. Demo only; no task was saved.`,
                );
                setCreateOpen(false);
              }}
            >
              <label htmlFor="lab-task-title">Task title</label>
              <Input
                glass={{ material: 'clear' }}
                id="lab-task-title"
                required
                maxLength={180}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="What needs to be done?"
              />
              <p>Your draft stays here until this page reloads.</p>
              <div className="lab-dialog-actions">
                <button
                  type="button"
                  className="lab-inline-button"
                  onClick={() => setCreateOpen(false)}
                >
                  Cancel
                </button>
                <Button variant="accent" type="submit" disabled={!draft.trim()}>
                  Preview action
                  <ArrowUpRight size={14} />
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </MaterialProvider>
  );
}
