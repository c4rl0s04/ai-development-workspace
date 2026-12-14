# M1.2.3 — Graphite workspace

## Palette and materials

This lab-only iteration replaces olive with graphite and restrained steel cues.
Production globals and application pages are unchanged. Canonical values remain
in `src/components/design-system/theme/tokens.css`, scoped to `.workspace-theme`
and its overlay roots.

| Role | Value | Use |
|---|---|---|
| Environment | `#13161c` | Dark neutral stage |
| Reading | `#20242c` | Stable task content |
| Raised | `#2a303a` | Inspector and opaque fallback |
| Muted | `#191e26` | Secondary sections |
| Primary text | `#edf0f5` | Titles and task names |
| Secondary / muted | `#c7cfdb` / `#a7b2c3` | Metadata hierarchy |
| Focus | `#b7d2ff` | Keyboard focus and selected-row edge |
| Action | `#526b8b` | Restrained blue-steel control |

Liqui tint ranges from `rgb(78 89 107 / 52%)` to
`rgb(21 26 35 / 76%)`. Specular rims use cool white rather than green.
The stationary background ribbons remain solely to make chrome refraction
readable; their contrast is restrained. No running animation, simulated light
tracking or additional rendering library is introduced. Green is reserved for
semantic success/Done, not the application's personality.

Glass remains in navigation and tools. Task lists, cards and inspector reading
regions remain stable and readable. Opaque/high-contrast material preferences
use the same graphite semantic surfaces.

## Interaction rules

- Hover and selection use 120 ms background/color/shadow feedback, without moving
  controls or task rows.
- Inspector entry uses 180 ms opacity plus a six-pixel lateral displacement on
  desktop. It communicates the neighboring detail relationship; mobile retains
  the established modal focus containment and immediate positioning.
- Keyboard focus is immediate. Search remains immediate because it is a frequent
  command-entry interaction. Dialogs/popovers retain the shared strong ease-out.
- Reduced-motion preferences disable animation and transition, including inspector
  entry. There are no animation dependencies.

## Workflow screen boundary

The workflow view is synthetic, local-only visual validation of density, grouping
and contextual inspection. It does not implement transitions or persistence.
Blocked dependencies and manual On Hold remain distinct from workflow stage.
No drag interaction may imply bypassing application transition rules.

## Reuse and responsive layout

- `/design-lab` and `/design-lab/kanban` use the same `DesignLab` composition,
  fixtures, project switcher, search, dialogs, material controls and inspector.
- `TaskCard` and `WorkflowBoard` accept typed presentation data; `workflow-model.ts`
  owns only the display projection, not production transition rules.
- Seven stages plus projected On Hold are arranged in compact wrapped columns.
  Ultrawide shows eight columns; ordinary desktop uses four, then three. This
  intentionally trades spatial stage continuity for no page-level overflow.
  Below 650px a native stage selector shows one lane, with counts for discovery.
- Selection focuses the shared inspector. Mobile uses the existing Base UI modal;
  Escape returns to the originating card. On Hold cards retain their actual stage.
- Dependency labels describe relationships, not a claim that execution is blocked:
  these fixtures do not evaluate production guards. There is no drag handler,
  workflow mutation, network request or backend integration.
- The showcase includes a reusable task card and link to the board. New components
  remain local design-system compositions; no competing framework was installed.

## Validation and review evidence

2026-10-20, Node 24.21.0 / npm 11.19.0. Existing headless Chromium and
Playwright WebKit were reused; no browser or package installation was needed.
Rendered captures and interaction assertions live in `m123-evidence/`.

The desktop review preserved stable reading surfaces and compact rows; the board
uses smaller typed task cards rather than glass cards. The mobile review found
that adding a third navigation item overflowed at 320px. A bounded correction
uses three equal minmax-zero navigation columns and removes its trailing chevron.
This fixes the content sizing rather than hiding page overflow.

Automated checks: format, lint, TypeScript, 24 tests, production build and two HTTP
tests. The HTTP suite verifies HTML and RSC 404s for all three lab routes.
Mechanical UI detector returned zero findings; this is not visual or accessibility
certification. No auth, database, migration, cloud or production page change.

Limitations: fixtures are intentionally small; long boards/virtualization await
M1.3 requirements. No drag-and-drop, transition authorization, saved preferences,
agent execution or live data. WebKit is not a physical Safari/iPhone test.
Contrast on every backdrop, screen-reader journeys, GPU cost and real-device INP
remain unmeasured. Desktop inspector entry is animated; closing is immediate to
avoid retaining invisible/focusable task content solely for exit decoration.

## Final refinement — current layout authority

The wrapped-column geometry above records M1.2.3 history and is superseded by the
final refinement. Desktop uses a single horizontal row of eight fixed256px lanes
and a reserved340px detail rail; selecting a task never changes lane width, row
or board viewport width. Arrow controls and a focusable scroll region support
Left/Right/Home/End; normal Tab navigation scrolls focused cards into view.
Below980px the rail gives way to the shared modal inspector; below650px a native
stage selector shows one populated lane. No animation conceals a layout change.

Project, attention filter and stage are validated URL parameters shared by list
and board. Transient search/draft/inspector state is not persisted or represented
as backend state. Project/filter changes resolve an empty requested stage to a
populated one and replace the canonical stage URL without adding a history step.
Selecting a new filter/project creates history; Back/Forward restores context.

Counts refer to unique visible tasks. Held tasks appear once in On Hold, retain
the actual stage on their card/detail, and are noted in their original stage's
header. Dependencies remain labels, not evaluated guards or manual holds.
Mobile reading starts below a compact switcher/nav/header; duplicate breadcrumbs
and the library link no longer precede tasks. The library remains in the footer.
44px mobile hit areas preserve small glyphs, not undersized tap controls.

See [final evidence/readiness](final-refinement/README.md) and
[selective migration plan](production-migration-plan.md). No production migration
or M1.3 workflow implementation is authorized by these design decisions.
