# Liquid Glass foundation — provisional, local-only

**Current authority:** M1.2.3 graphite/steel and the persisted Impeccable surface
brief. The original olive foundation sections below are retained as history;
current palette/routes/behavior are in [graphite workflow](graphite-workflow.md).

The approved olive-toned Projects prototype is the visual reference. This phase
makes that direction reusable; it does not approve a production migration.

Open:

- http://127.0.0.1:3100/design-lab — interactive Projects prototype.
- http://127.0.0.1:3100/design-lab/components — component showcase.

Run `npm run dev -- --port 3100` from the experimental worktree. Neither view
requires an environment file. Both server pages return 404 before importing the
client module in production. HTTP tests cover HTML and RSC requests to both URLs.
The guard prevents route access; it is not a promise to remove source strings
from every compiled artifact. Never add private data to demo fixtures.

## Organization and readiness

```text
src/components/design-system/
  ui/                 Liqui registry components + small semantic primitives
  materials/          Optics provider and accessible material preference hook
  theme/              Semantic tokens and primitive recipes
  compositions/       ProjectHeader, ProjectSwitcher, TaskRow, TaskInspector,
                      TaskStatusIndicator, RepositoryIndicator, ActivityTimeline
  lib/utils.ts        Existing clsx/tailwind-merge helper
src/components/design-lab/
  design-lab.tsx      Demo interaction state and Projects composition
  component-showcase.tsx
  fixtures.ts         Synthetic projects/tasks only
  materials.css       Demo background + explicit shared CSS imports
  showcase.css        Showcase layout only
```

**Ready for reuse within the experiment:** all twelve imported Liqui component
families; semantic IconButton, Textarea, Badge, Alert, Skeleton, EmptyState,
CompactCard, Breadcrumbs and SidebarItem; Base UI Switch/Separator; the seven
application compositions listed above. Table presentation is semantic HTML with
shared `.ws-table` styling, not a new data-table engine. Styling recipes for
showcase tables currently live with the gallery and should move to the shared
stylesheet when a second real consumer needs them.

**Still provisional:** production form integration, complete screen-reader review,
real Safari/Firefox and low-end GPU measurements, and any production theme scope.
Status labels demonstrate the seven existing workflow names; they implement no
transition rules. Inspector close/focus restoration belongs to its parent (the
parent knows the originating row), while the composition handles Escape and
exposes the panel ref. Selection is controlled rather than copied into internal
state. Application compositions accept presentation data and callbacks, and never
import fixtures, services, authentication, database code or provider SDKs.

The retained internal `lab-*` CSS names are shared composition classes from the
approved prototype, not a dependency on demo data. New generic primitives use
`ws-*`. Avoid gratuitous renaming; visual/behavioral compatibility is more useful
than a broad naming-only rewrite.

## Reuse pattern

```tsx
import { MaterialProvider } from '@/components/design-system/materials/provider';
import { Button } from '@/components/design-system/ui/button';
import { TaskRow } from '@/components/design-system/compositions/project';
// Explicitly import theme/tokens.css, theme/components.css and the composition
// stylesheet at the owning route/layout once. Do not import demo materials.css.

<MaterialProvider material="auto">
  <div className="workspace-theme" data-theme="dark">
    <Button variant="accent" onClick={onCreate}>Create project</Button>
    <TaskRow identifier="ATL-24" title="Project context" category="Interface"
      status="Backlog" selected={selected} onSelect={onSelect} />
  </div>
</MaterialProvider>
```

Call `useMaterialPreference()` once at the owning shell and pass its effective
material to `MaterialProvider`. Keep high-contrast/reduced-transparency overrides
active; the CSS fallback is a second safeguard.

Use solid accent for the primary action and danger only for meaningful risk.
Default glass is for tools on an informative backdrop. Use clear/flat controls
inside existing glass; do not stack optical lenses. An IconButton always requires
a label. Pair Input/Textarea with an actual label and connect help/errors with
`aria-describedby`; saving/validation/uncertain acknowledgements remain the
responsibility of the existing application form logic.

Base UI 1.9 treats Tooltip as a sighted-user hint (its popup intentionally has no
`role="tooltip"`/automatic description relationship). Always give the trigger an
accessible name and expose essential help as visible text/`aria-describedby`; do
not put required instructions only in a tooltip. This follows the [official
usage guidance](https://base-ui.com/react/components/tooltip).

Use Menu/ContextMenu for actions, Popover for contextual information, Dialog for
focused editing and AlertDialog for reviewed confirmation. Do not use a generic
dialog as a confirmation substitute. Toast uses the existing Base UI manager, not
Sonner. Critical errors must remain in context; toast is supplemental. Skeletons
are static and decorative; the loading region supplies the accessible name.

## Acquiring a component

See [complete inventory](component-inventory.md) and
[registry provenance](registry-sources.json). Select an uninstalled component only
for a concrete requirement. Do not add another version of an existing control.

```sh
npx --yes shadcn@4.22.1 add https://liqui.design/r/field.json --dry-run
npx --yes shadcn@4.22.1 add https://liqui.design/r/field.json --diff
```

`components.json` uses Base Nova and aliases only into this design system. The
registry is mutable: inspect source, dependencies, license and CSS before applying
anything. `liqui.json` proposes global `:root`/`.dark` tokens, and `utils` may
propose a different helper dependency. Preserve scoped tokens and the existing
helper instead. Add reviewed source without overwriting unrelated files, retain
the MIT attribution, scope all portals, and record source URL/hash and local
adaptations. Verify Base UI 1.9.0/React 19/Tailwind 4 compatibility; do not silently
upgrade dependencies or adopt a second framework.

For a shadcn-only component use the explicit Base Nova registry URL listed in the
inventory, not a default Radix or React Aria variant. Catalog availability does
not authorize its transitive dependencies. The Liqui optical switch/slider engine
is deliberately deferred; the current value switch is a small Base UI composition.

## Dependencies and cost

No packages were added or upgraded in this phase. The six spike additions remain
pinned: `@base-ui/react` 1.9.0, `@liqui-design/glass` 0.5.0,
`class-variance-authority` 0.7.1, `clsx` 2.1.1, `tailwind-merge` 3.7.0,
`lucide-react` 1.59.0. Runtime scripts remain disabled. No canvas animation engine,
new toast package, table framework or motion dependency was introduced.

The gallery intentionally loads more component source than Projects. Imports are
specific subpaths/files, without a system-wide barrel. The eight new component
families are imported only by the gallery. Existing Projects acquires the shared
Input and controlled compositions; assess measured dev transfers separately from
production route sizes. Production routes remain untouched and the lab serves
404; a live production bundle/performance claim would be misleading.

## Recommended production migration — requires separate approval

1. Approve this showcase, tokens and interaction behavior after visual review.
   Test physical Safari, Firefox, 200% text/zoom, screen reader, and lower-end GPU.
2. Introduce the explicit scoped theme/provider at the authenticated shell in a
   separate branch. Keep owner authorization, private cache and route boundaries.
   Confirm portals use the same tokens; do not replace globals wholesale.
3. Migrate navigation/header/loading/empty presentation first, preserving URLs,
   working navigation and honest placeholder copy.
4. Migrate Projects and task list/detail presentation through the existing
   authorized loaders. Map domain statuses to labels at the adapter boundary.
   Keep actual repository URLs validated by current business services.
5. Migrate forms last: retain Origin protections, mutation authorization,
   saving locks, field errors, revision conflicts, uncertain-create reconciliation
   and retained input. Test with the existing form regressions and browser flows.
6. Measure an approved production-like Preview against the same baseline/device,
   including JS transfer, Web Vitals, paint/compositing and navigation. Prefer
   frost/opaque for expensive or illegible surfaces. Only then consider release.

No workflow, Kanban, authentication, persistence or cloud changes are part of this
foundation. See [tokens](tokens.md) and [validation](validation.md).

## Product-design quality process

The subsequent [quality iteration](quality/README.md) adds independent craft and
browser assessments, attributed application references, a scoped interaction
contract and before/after evidence. Follow this process rather than regenerating
component styles for every feature. The mobile inspector now uses modal Dialog
behavior; the desktop inspector remains adjacent/nonmodal. Search uses native
input/result buttons with Arrow/Enter handling, not a claimed ARIA combobox.

## M1.2.3 graphite iteration

Current lab palette is graphite/steel; earlier olive screenshots document history.
See [graphite theme and workflow](graphite-workflow.md). Open `/design-lab/kanban`
for a synthetic seven-stage board plus projected On Hold, using the same shell,
search and inspector as the Projects list. Production remains inaccessible.

## Impeccable integration (4.7.0)

The [repeatable workflow](impeccable-workflow.md) now defines surface-context
resolution, hook verification, independent critique, component reuse and browser
validation. The [current review](impeccable-review/REVIEW.md) is audit-only.
Historical olive references above record earlier phases; graphite/workflow
constraints govern current lab work. No production migration is implied.

## Final refinement and migration readiness

The [final refinement](final-refinement/README.md) supersedes wrapped board layout
with fixed-width horizontal lanes, a stable desktop detail rail, URL-backed scope
and compact mobile targets. Review before/after evidence before extending it.
Use the [selective migration plan](production-migration-plan.md); never merge the
entire spike or its synthetic workflow/demo handlers into the real application.
