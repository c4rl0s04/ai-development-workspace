'use client';
import {
  ChevronRight,
  GitFork,
  Layers2,
  PanelRightClose,
  X,
} from 'lucide-react';
import { type ReactNode, type Ref, useId, useSyncExternalStore } from 'react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '../ui/dialog';
import { IconButton } from '../ui/primitives';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

// Presentation contracts: no fixture, database, authorization or provider coupling.
export type TaskStatus =
  | 'Backlog'
  | 'Specification'
  | 'Pending review'
  | 'Ready'
  | 'In progress'
  | 'Review'
  | 'Done';
export type ProjectIdentity = {
  id: string;
  name: string;
  key: string;
  description: string;
  color: string;
  repo: string;
};
export function TaskStatusIndicator({ value }: { value: TaskStatus }) {
  return (
    <span className="lab-status" data-status={value}>
      <span aria-hidden="true" />
      {value}
    </span>
  );
}
export function RepositoryIndicator({ repository }: { repository: string }) {
  return (
    <span className="ws-repository">
      <GitFork size={14} />
      {repository}
    </span>
  );
}
export function ProjectHeader({
  project,
  actions,
}: {
  project: ProjectIdentity;
  actions?: ReactNode;
}) {
  return (
    <header className="lab-project-header">
      <div className="lab-project-mark" style={{ background: project.color }}>
        <Layers2 size={25} />
      </div>
      <div>
        <h1>{project.name}</h1>
        <p>{project.description}</p>
      </div>
      <span className="lab-project-key">{project.key}</span>
      {actions}
    </header>
  );
}
export function ProjectSwitcher({
  projects,
  value,
  onChange,
}: {
  projects: readonly ProjectIdentity[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Select
      value={value}
      onValueChange={(next) => {
        if (next) onChange(next);
      }}
    >
      <SelectTrigger
        aria-label="Project"
        className="lab-switch"
        glass={{ material: 'clear' }}
      >
        <SelectValue>{projects.find((p) => p.id === value)?.name}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {projects.map((p) => (
          <SelectItem key={p.id} value={p.id}>
            {p.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
export function TaskRow({
  identifier,
  title,
  category,
  status,
  selected,
  onSelect,
  buttonRef,
}: {
  identifier: string;
  title: string;
  category: string;
  status: TaskStatus;
  selected: boolean;
  onSelect: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className="lab-task-row"
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="lab-task-number">{identifier}</span>
      <span className="lab-task-name">
        {title}
        <small>{category}</small>
      </span>
      <TaskStatusIndicator value={status} />
      <ChevronRight size={13} />
    </button>
  );
}
export function TaskInspector({
  identifier,
  title,
  status,
  description,
  children,
  actions,
  onClose,
  panelRef,
}: {
  identifier: string;
  title: string;
  status: TaskStatus;
  description: string;
  children: ReactNode;
  actions?: ReactNode;
  onClose: () => void;
  panelRef?: Ref<HTMLElement>;
}) {
  const mobile = useSyncExternalStore(
    subscribeCompactInspector,
    compactInspector,
    () => false,
  );
  const panelId = useId();
  const content = (
    <>
      <div className="lab-inspector-toolbar">
        <span>{identifier}</span>
        <div>
          {actions}
          {mobile ? (
            <DialogClose
              className="ws-icon-button"
              aria-label="Close task inspector"
            >
              <X size={17} />
            </DialogClose>
          ) : (
            <IconButton label="Close task inspector" onClick={onClose}>
              <PanelRightClose size={17} />
            </IconButton>
          )}
        </div>
      </div>
      <div className="lab-inspector-body">
        <TaskStatusIndicator value={status} />
        {mobile ? (
          <DialogTitle className="lab-inspector-title">{title}</DialogTitle>
        ) : (
          <h2>{title}</h2>
        )}
        {mobile ? (
          <DialogDescription className="lab-task-description">
            {description}
          </DialogDescription>
        ) : (
          <p className="lab-task-description">{description}</p>
        )}
        {children}
      </div>
    </>
  );
  if (mobile)
    return (
      <Dialog
        open
        onOpenChange={(open) => {
          if (!open) onClose();
        }}
      >
        <DialogContent
          id={panelId}
          ref={panelRef as Ref<HTMLDivElement>}
          className="lab-inspector lab-mobile-inspector"
          initialFocus={() => document.getElementById(panelId)}
          finalFocus={false}
          glass={{ material: 'clear' }}
        >
          {content}
        </DialogContent>
      </Dialog>
    );
  return (
    <aside
      ref={panelRef}
      tabIndex={-1}
      className="lab-inspector"
      aria-label={`Task ${identifier}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && !event.defaultPrevented) onClose();
      }}
    >
      {content}
    </aside>
  );
}
function compactInspector() {
  return window.matchMedia('(max-width: 980px)').matches;
}
function subscribeCompactInspector(update: () => void) {
  const media = window.matchMedia('(max-width: 980px)');
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
}

export function ActivityTimeline({
  events,
}: {
  events: readonly { id: string; label: string; detail: string }[];
}) {
  return (
    <ol className="lab-timeline">
      {events.map((event) => (
        <li key={event.id}>
          <span aria-hidden="true" />
          <div>
            {event.label}
            <small>{event.detail}</small>
          </div>
        </li>
      ))}
    </ol>
  );
}
