# Selective frontend migration after final lab review

## Recommendation and authority

The graphite primitives/compositions are a candidate for a focused production
presentation migration after human visual approval and the final refinement
checks. This is not approval to merge the spike or ship the conceptual board.
No backend/cloud work is required by the visual migration. Keep this worktree
unchanged during the future migration; start a separate worktree from fresh
`origin/main`, inspect its current AGENTS and service contracts, and create an
approved feature branch there. Main may have advanced since this experiment.

## What to carry

| Category | Treatment |
|---|---|
| CVA/clsx/tailwind-merge helper; small IconButton/Badge/Separator/Skeleton primitives | Reuse implementation after verifying current main's dependency versions and accessible names |
| Scoped graphite tokens and material provider | Reuse values and preference behavior; mount in authenticated shell only, scope portals, preserve opaque/high-contrast/reduced-motion defaults |
| Liqui/Base UI Button, Menu, Popover, Dialog, AlertDialog, Tooltip, Select, Input | Reuse behavior/license with minimal application-specific styling; verify real form submission, labels/errors/disabled states and long values |
| ProjectHeader, ProjectSwitcher, RepositoryIndicator, TaskRow, ActivityTimeline | Adapt typed display contracts and labels to actual project/task/authorized event data; no fixture imports |
| TaskInspector | Adapt to real detail routes, loading/error/notfound states, durable URLs and approved responsive behavior; do not turn it into the sole authorization boundary |
| Shell/sidebar/toolbars, refinement styles | Extract from demo composition into actual route/layout adapters; remove lab copy/provenance, use actual Overview/Projects/Approvals routes and pending navigation behavior |
| Demo `DesignLab`, view-state helper, fixtures, material demo controls, draft-preview form, notice handlers, lab background scene | Keep experimental. Do not copy into production as a page or use synthetic counts/data. Recreate necessary layout from typed real presentation data |
| WorkflowBoard/TaskCard/status projection | Keep experimental until M1.3. Seven future stage examples do not authorize transitions or a production Kanban |
| Component showcase and evidence scripts | Keep local-only; source reference/documentation, not production routes or CI runtime dependencies |

Review exact source and registry provenance for every copied family. Retain MIT
license and upstream attribution. Do not acquire duplicate components or update
all registries blindly. Existing main may already provide some helpers.

## Logical migration steps

1. Baseline fresh main: clean install and current format/lint/types/unit/build/HTTP
   checks. Capture real authorized read-only UI states in an approved test setup;
   no private records should appear in screenshots or fixtures.
2. Add only required pinned UI dependencies and scoped theme/provider. Introduce
   tokens, primitives and license/provenance in one reviewable change. Keep root
   globals separate and retain system font loading with no remote font dependency.
3. Replace authenticated shell/navigation presentation. Keep real routes,
   breadcrumbs, active/pending state, logout form, Origin handling and skip links.
   Overview/Approvals retain honest milestone boundaries; no fake metrics/inbox.
4. Migrate Projects list/detail using existing authorized loaders. Then Tasks
   list/detail; keep identifiers/statuses from trusted service outputs, pagination,
   ownership, unavailable/error boundaries and real repository validation.
5. Migrate create/edit forms separately. Preserve save locks, server validation,
   duplicate-key recovery, stale-revision rejection and uncertain-create
   reconciliation. Use real native submit controls; do not copy preview actions.
6. Adapt detail routes/inspector only if explicitly approved. Use URL identity and
   proper notfound/error/loading; preserve focus and navigation back behavior.
   The lab's fixed detail rail is evidence, not a mandate for every real route.
7. Validate actual auth and persistence read/write journeys in an isolated test
   environment. Use synthetic records only with approval. Confirm every service
   still calls requireOwner/requireOwnerMutation and retains RLS/transaction-local
   identity/revisions. Visual work must not edit those boundaries.
8. Run main's full checks and meaningful form/browser regressions. Validate
   320/390/tablet/1440/1920, actual browser zoom, keyboard and screen reader,
   contrast/fallbacks, Safari/Firefox, long/empty/error/loading states. Compare JS,
   navigation and paint cost with the same production-like build/device profile.
9. Separate reviewed PR/Preview authorization from implementation. Do not modify
   cloud configuration, production variables, migrations or MCP to support a
   frontend theme. Preserve release/rollback ability through a small change set.

## Release gates and deferred scope

Human visual approval; real auth/persistence/form regression evidence; no fixture
imports or fake workflow actions; no security-boundary diffs; accessible mobile
controls and long-content behavior; acceptable measured production bundle/paint
cost; separate deployment approval. Physical Safari/AT and actual browser zoom
remain checks before production release, not claims inferred from screenshots.

M1.3 owns workflow transitions, dependency guards, audited holds/history and any
real board. M1.4 owns its specified approval/specification behaviors. A prettier
status control must never create an unrestricted transition API.
