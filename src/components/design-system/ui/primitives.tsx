'use client';
import { Separator as BaseSeparator } from '@base-ui/react/separator';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { cva } from 'class-variance-authority';
import type {
  ButtonHTMLAttributes,
  HTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from 'react';
import { cn } from '../lib/utils';

const badgeVariants = cva('ws-badge', {
  variants: {
    tone: {
      neutral: 'ws-tone-neutral',
      success: 'ws-tone-success',
      warning: 'ws-tone-warning',
      danger: 'ws-tone-danger',
    },
  },
  defaultVariants: { tone: 'neutral' },
});
export function Badge({
  tone = 'neutral',
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
}) {
  return <span {...props} className={cn(badgeVariants({ tone }), className)} />;
}
export function IconButton({
  label,
  className,
  children,
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> & {
  label: string;
}) {
  return (
    <button
      {...props}
      type={props.type ?? 'button'}
      aria-label={label}
      className={cn('ws-icon-button', className)}
    >
      {children}
    </button>
  );
}
export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn('ws-textarea', className)} />;
}
/** A value control deliberately has no optical lens or custom motion engine. */
export function Switch(
  props: Omit<BaseSwitch.Root.Props, 'className' | 'children'> & {
    className?: string;
  },
) {
  return (
    <BaseSwitch.Root
      {...props}
      className={cn(
        'ws-switch',
        typeof props.className === 'string' && props.className,
      )}
    >
      <BaseSwitch.Thumb className="ws-switch-thumb" />
    </BaseSwitch.Root>
  );
}
export function Separator({
  className,
  ...props
}: Omit<BaseSeparator.Props, 'className'> & { className?: string }) {
  return <BaseSeparator {...props} className={cn('ws-separator', className)} />;
}
export function Alert({
  title,
  children,
  tone = 'neutral',
}: {
  title: string;
  children: ReactNode;
  tone?: 'neutral' | 'danger' | 'warning';
}) {
  return (
    <div className={cn('ws-alert', `ws-tone-${tone}`)}>
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  );
}
export function Skeleton({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={cn('ws-skeleton', className)}
    />
  );
}
export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="ws-empty">
      <h3>{title}</h3>
      <p>{children}</p>
      {action}
    </div>
  );
}
export function CompactCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="ws-card">
      <h3>{title}</h3>
      {children}
    </article>
  );
}
export function Breadcrumbs({
  items,
}: {
  items: readonly { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="ws-breadcrumbs">
        {items.map((item, index) => (
          <li key={item.label}>
            {item.href ? (
              <a href={item.href}>{item.label}</a>
            ) : (
              <span
                aria-current={index === items.length - 1 ? 'page' : undefined}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
export function SidebarItem({
  selected,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { selected: boolean }) {
  return (
    <button
      {...props}
      type="button"
      className={cn('ws-sidebar-item', selected && 'is-active')}
      aria-pressed={selected}
    >
      {children}
    </button>
  );
}
