'use client';
import { ChevronLeft, ChevronRight, GitBranch, Pause } from 'lucide-react';
import { type Ref, useRef } from 'react';
import { IconButton } from '../ui/primitives';
import { TaskStatusIndicator, type TaskStatus } from './project';

import {
  workflowStages,
  workflowLane,
  type WorkflowTask,
} from './workflow-model';
export function TaskCard({
  task,
  identifier,
  selected,
  onSelect,
  buttonRef,
}: {
  task: WorkflowTask;
  identifier: string;
  selected: boolean;
  onSelect: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
}) {
  return (
    <button
      type="button"
      className="ws-task-card"
      aria-pressed={selected}
      onClick={onSelect}
      ref={buttonRef}
    >
      <span className="ws-card-meta">
        <span>{identifier}</span>
        <span>{task.category}</span>
      </span>
      <strong>{task.title}</strong>
      {task.onHold && (
        <span className="ws-card-condition">
          <Pause size={12} />
          On Hold · {task.status}
        </span>
      )}
      {task.dependency && (
        <span className="ws-card-condition">
          <GitBranch size={12} />
          Depends on {task.dependency.split(' · ')[0]}
        </span>
      )}
      <span className="ws-card-status">
        <TaskStatusIndicator value={task.status} />
      </span>
    </button>
  );
}
export function WorkflowBoard({
  tasks,
  projectKey,
  selected,
  onSelect,
  buttonRef,
  listRef,
  lane,
  onLaneChange,
}: {
  tasks: readonly WorkflowTask[];
  projectKey: string;
  selected: number | null;
  onSelect: (number: number) => void;
  buttonRef?: (number: number, node: HTMLButtonElement | null) => void;
  listRef?: Ref<HTMLElement>;
  lane: string;
  onLaneChange: (lane: string) => void;
}) {
  const scroller = useRef<HTMLElement>(null);
  const lanes = [...workflowStages, 'On Hold'];
  return (
    <section
      className="ws-workflow"
      aria-label="Conceptual workflow board"
      id="lab-tasks"
      tabIndex={-1}
      ref={listRef}
    >
      <div className="ws-board-note">
        <span>{tasks.length} tasks · Held tasks appear only in On Hold</span>
        <div className="ws-board-scroll-actions">
          <IconButton
            label="Scroll stages left"
            onClick={() => scroller.current?.scrollBy({ left: -270 })}
          >
            <ChevronLeft size={16} />
          </IconButton>
          <IconButton
            label="Scroll stages right"
            onClick={() => scroller.current?.scrollBy({ left: 270 })}
          >
            <ChevronRight size={16} />
          </IconButton>
        </div>
      </div>
      <label className="ws-mobile-lane">
        View stage
        <select
          value={lane}
          onChange={(event) => onLaneChange(event.target.value)}
        >
          {lanes.map((stage) => (
            <option
              key={stage}
              value={stage}
              disabled={
                tasks.length > 0 &&
                !tasks.some((task) => workflowLane(task) === stage)
              }
            >
              {stage} (
              {tasks.filter((task) => workflowLane(task) === stage).length})
            </option>
          ))}
        </select>
      </label>
      <section
        className="ws-board-viewport"
        ref={scroller}
        aria-label="Workflow stages"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard access to the horizontal scroll region.
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            scroller.current?.scrollBy({
              left: event.key === 'ArrowRight' ? 270 : -270,
            });
          }
          if (event.key === 'Home' || event.key === 'End') {
            event.preventDefault();
            scroller.current?.scrollTo({
              left: event.key === 'Home' ? 0 : scroller.current.scrollWidth,
            });
          }
        }}
      >
        <div className="ws-board-columns">
          {lanes.map((stage) => {
            const items = tasks.filter((task) => workflowLane(task) === stage);
            return (
              <section
                className="ws-board-column"
                data-mobile-active={lane === stage}
                aria-label={stage}
                key={stage}
              >
                <header>
                  <h2>
                    {stage === 'On Hold' ? (
                      <>
                        <Pause size={13} />
                        On Hold
                      </>
                    ) : (
                      <TaskStatusIndicator value={stage as TaskStatus} />
                    )}
                  </h2>
                  <span>{items.length}</span>
                </header>
                {stage === 'On Hold' && (
                  <p className="ws-hold-note">
                    Separate condition. Original stage retained.
                  </p>
                )}
                {stage !== 'On Hold' &&
                  tasks.some(
                    (task) => task.onHold && task.status === stage,
                  ) && (
                    <p className="ws-hold-note">
                      {
                        tasks.filter(
                          (task) => task.onHold && task.status === stage,
                        ).length
                      }{' '}
                      held in On Hold
                    </p>
                  )}
                <div className="ws-column-tasks">
                  {items.map((task) => (
                    <TaskCard
                      key={task.number}
                      task={task}
                      identifier={`${projectKey}-${task.number}`}
                      selected={selected === task.number}
                      onSelect={() => onSelect(task.number)}
                      buttonRef={(node) => buttonRef?.(task.number, node)}
                    />
                  ))}
                  {!items.length && (
                    <p className="ws-lane-empty">No tasks in this stage</p>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </section>
  );
}
