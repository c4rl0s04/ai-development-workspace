---
version: 1
slug: "src-components-design-lab-design-lab-tsx"
primary_target: "src/components/design-lab/design-lab.tsx"
related_targets: ["src/components/design-system/compositions/workflow.tsx","src/app/design-lab/page.tsx","src/app/design-lab/kanban/page.tsx","src/components/design-lab/component-showcase.tsx"]
---

# Projects and workflow lab — existing visual authority

Mode: Operate. Platform: web application with desktop-style conventions.
Primary target: src/components/design-lab/design-lab.tsx.
Related targets: src/components/design-system/compositions/workflow.tsx,
src/app/design-lab/page.tsx, src/app/design-lab/kanban/page.tsx,
src/components/design-lab/component-showcase.tsx.

## Audience and job

The single owner scans synthetic project tasks, searches, selects an item and
reads contextual details without losing the list/board origin. The board tests
future workflow presentation; it is not an implemented workflow service.

## Established direction

M1.2.3 graphite/charcoal, quiet steel-blue cues, system sans typography, compact
reading density. Genuine Liqui material belongs to navigation/tools; stable dark
surfaces carry task content. No olive identity, neon, decorative statistics or
marketing compositions. Preserve current direction; critique is not redesign.
Canonical values: src/components/design-system/theme/tokens.css.
See docs/design-system/graphite-workflow.md for material and motion decisions.

## Layout and behavior

Shared shell, project switcher, search, task selection and inspector. Desktop
inspector is nonmodal; compact inspector uses Base UI Dialog, visible geometry,
focus containment and origin restoration. Search is immediate. General feedback
120ms, inspector/dialog entrance180ms, shared ease-out, reduced-motion overrides.
Seven stages plus projected On Hold retain the underlying stage; no drag or
transition capability is implied. Mobile shows a selectable stage.

## Reuse and boundaries

Use Base UI/Liqui ui primitives and typed compositions before authoring controls.
CVA/clsx/tailwind-merge/Lucide/Tailwind remain the current stack. No new framework,
fonts or motion dependency without a concrete need and authorization.
Synthetic local data only. All design-lab routes return404 in production.
No production-page/auth/backend/cloud/MCP changes are authorized by this brief.

## Evidence and open decisions

Use fresh desktop1440/1920, mobile390/320 and inspector/search/overlay captures;
measure typography, motion and keyboard behavior. Distinguish source evidence,
browser assertions and subjective judgment. Existing evidence in
m123-evidence is historical, not proof of the current render. Outstanding:
continuous board-stage scanning, navigation continuity, high-volume data,
physical Safari, assistive technology and GPU measurements.

## Final refinement resolution

Current desktop board is a fixed256px-lane horizontal row with a reserved340px
detail rail; inspection must retain lane geometry and scroll. Mobile context is
compact, principal controls44px, and selected stage recovers to populated work.
Project/filter/stage are URL-backed; no global store or workflow mutation exists.
Automatic Codex hook dispatch was observed during actual final-refinement edits.
See docs/design-system/final-refinement/README.md for evidence and limitations.
