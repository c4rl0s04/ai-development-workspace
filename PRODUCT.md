# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

User-selected Next.js 16, React, TypeScript, Tailwind CSS, Node 24 and npm.

## Users and purpose

A single owner will manage software projects, versioned specifications, human approvals and supervised coding agents. Technical specification v0.2 remains authoritative.

## Current scope

M1.1 owner-only GitHub login is merged and Production login is owner-confirmed. The local M1.2 slice adds persistent projects, repository associations and Backlog tasks, with revision-checked editing. Approvals, Kanban transitions, specifications, MCP and execution are not implemented. Hosted data awaits Issue #7 hardening review and separate migration/deployment approval.

## Accessibility

Keyboard-accessible navigation, visible focus, meaningful headings, adequate contrast and responsive content without horizontal overflow.

## Open visual decisions

No brand assets or visual system supplied. The initial shell uses a restrained workspace design; final branding remains open.

## Experimental design-lab scope

On `spike/m1-liquid-glass-ui`, `/design-lab`, `/design-lab/kanban` and
`/design-lab/components` are local-only synthetic UI surfaces. They explore
Projects and future workflow presentation, not new production capabilities.
Their current graphite Liquid Glass direction and source-of-truth boundaries
are documented in [the scoped design system](docs/design-system/README.md).
The earlier foundation/milestone text above is historical context of this spike;
use the current technical specification and actual services for production truth.
