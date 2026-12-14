# Experimental workspace component system

- This directory is the graphite / steel Liquid Glass language, used only by `/design-lab`, `/design-lab/kanban` and `/design-lab/components`. Real application pages have not migrated. Preserve the production 404 guard for all lab routes.
- Reuse `ui/` and `compositions/project.tsx` before creating controls. Button/Dialog/Select/Menu/Toast behavior comes from the existing Liqui/Base UI sources. Do not add parallel Radix, React Aria, Sonner or dashboard frameworks.
- Tokens live in `theme/tokens.css`; material defaults and accessibility preferences live in `materials/provider.tsx`. Glass is application chrome; dense records use stable surfaces. Keep portal roots scoped to `workspace-theme` with dark appearance. Never inject theme overrides at `:root` or alter real application globals as a side effect.
- Application compositions accept typed display data/callbacks and import neither fixtures nor application services. `design-lab/` owns synthetic state and examples. Authorization, mutation safety and workflow rules remain outside this UI system.
- For a missing component, inspect `docs/design-system/component-inventory.md`, use the pinned shadcn CLI dry-run/diff, review dependencies/license/CSS and preserve attribution. Do not blindly apply registry theme/global/helper changes. Record source hashes in the provenance manifest.
- Validation: existing format/lint/typecheck/unit/build/HTTP commands, including production HTML/RSC 404 for all lab routes. Browser-check keyboard/focus, mobile, Chromium/WebKit and accessibility fallbacks for interaction changes. See `docs/design-system/README.md` for reuse and the separately approved migration plan.

## Product-quality iteration

- Use `docs/design-system/quality/interaction-spec.md` as the scoped Operate-mode contract. It complements the graphite token system; it does not replace production DESIGN.md.
- Begin with a rendered baseline and a named task/problem. Preserve before screenshots, inspect desktop/mobile plus the affected overlay, then document a second visual review and any bounded correction. A clean static detector is not visual approval.
- Essential metadata is readable at actual rendered size. Remove repeated explanations before shrinking text. Glass supports controls; reading layers must not show competing background text.
- Search and task selection share an explicit focus handoff. Desktop inspector is nonmodal; a fixed mobile inspector uses the existing modal Dialog and restores row/list focus. Menus acknowledge actual actions without implying persistence or workflow progress.
- Routine visual decisions use the existing tokens/components and motion contract. New dependencies, direction changes, production migration and cloud actions still need their separately authorized scope. See quality/README.md for evidence and limitations.

## Impeccable integration

- Before lab UI work, load the installed Impeccable skill and run its current
  launcher `context --target <source>` once. The persisted Projects surface brief
  also maps workflow/showcase; preserve root production context and scoped lab
  authority. See `docs/design-system/impeccable-workflow.md`.
- Verify hook manifest/consent, not just default-enabled status. Native dispatch
  and manual smoke tests are different evidence; shell edits need an explicit
  scan fallback. Do not commit local hook paths/consent.
- Reuse existing primitives/compositions, then apply critique/layout/typeset/motion
  lenses to fresh browser evidence. Zero detector findings do not prove usability.
  Review-only tasks never authorize UI changes; implementation needs its own scope.

## Final refinement contracts

- Board stages are a single horizontal fixed-width row with a reserved desktop
  detail rail, never selection-dependent wrapped columns. Keep scroll position
  and stage geometry stable when mounting the inspector. Mobile uses the native
  populated-stage selector and modal detail behavior.
- Meaningful synthetic view scope is URL-backed; demo view-state is not a
  production service/store. Stage recovery changes display only, never task state.
- The production migration plan is selective: no blanket spike merge, fixtures,
  demo mutations or conceptual board in M1.2 production.
