import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  Badge,
  Breadcrumbs,
  EmptyState,
  IconButton,
  Skeleton,
  Textarea,
} from '../src/components/design-system/ui/primitives';

test('design system primitives preserve accessible names, error linkage and safe action defaults', () => {
  const html = renderToStaticMarkup(
    <>
      <IconButton label="Project settings">Settings</IconButton>
      <Textarea
        id="description"
        aria-invalid="true"
        aria-describedby="error"
        defaultValue="Retained draft"
      />
      <p id="error">Example error</p>
      <Badge tone="danger">Unavailable</Badge>
      <Skeleton />
      <EmptyState title="No tasks">Create the first task.</EmptyState>
    </>,
  );
  assert.match(html, /aria-label="Project settings"/);
  assert.match(html, /type="button"/);
  assert.match(html, /aria-invalid="true" aria-describedby="error"/);
  assert.match(html, /Retained draft/);
  assert.match(html, /ws-tone-danger/);
  assert.match(html, /aria-hidden="true"/);
  assert.match(html, /No tasks/);
});

test('breadcrumbs expose the current page and retain real navigation links', () => {
  const html = renderToStaticMarkup(
    <Breadcrumbs
      items={[{ label: 'Projects', href: '/projects' }, { label: 'Atlas' }]}
    />,
  );
  assert.match(html, /aria-label="Breadcrumb"/);
  assert.match(html, /href="\/projects"/);
  assert.match(html, /aria-current="page">Atlas/);
});
