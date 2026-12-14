# Workspace foundation

The interface serves a single owner navigating a development workspace. It uses a restrained light palette, a quiet slate sidebar, blue for navigation/focus and a system sans-serif family. Preserve this visual identity as project and task workflows evolve.

Desktop navigation stays in a 224px sidebar; below the desktop breakpoint, the same links remain visible in a horizontal row. Avoid a menu toggle for only three destinations. Workspace content can expand to 1600px for future project views; forms remain bounded to 42rem. Compact headings group primary actions. Tasks precede collapsible project metadata. Breadcrumbs connect projects, tasks and forms. Active navigation uses `aria-current`, and a skip link reaches the main landmark.

Only working route links are interactive. Placeholder content states what is absent and the milestone that introduces it. Do not add synthetic records, fake counters, simulated integrations or disabled creation/approval controls. Preserve contrast, visible keyboard focus and 320px layouts as pages evolve. Use the control-border token for identifiable input boundaries, quieter line borders for grouping. Loading states reserve a simple content shape without motion; navigation indicates pending links. Saving locks form fields and cancellation until the operation/navigation finishes. Errors receive focus without discarding input.

## Experimental lab visual authority — M1.2.3

The light workspace guidance above describes the existing application foundation;
it does not describe or constrain the separately authorized `/design-lab` family.
No production migration is authorized by the experiment.

## Colors

The lab uses graphite/charcoal with steel-blue action/focus cues, stable dark
reading surfaces and restrained Liqui navigation/control materials. Green is
semantic success only. Canonical scoped values are in
`src/components/design-system/theme/tokens.css`; see
[graphite/workflow decisions](docs/design-system/graphite-workflow.md).

## Typography

The existing system sans stack is intentional for this desktop-style web tool.
Task/body, metadata and heading roles must remain readable and consistent across
list, board and inspector. Judge actual computed sizes/line wrapping; do not
substitute a marketing font or shrink text to hide layout problems.

## Components

Reuse Base UI/Liqui primitives, shared materials and typed compositions from
`src/components/design-system`. Keep private services and demo fixtures separate.
The current scoped surface brief is loaded by `impeccable surface-brief read
src/components/design-lab/design-lab.tsx`; related board/showcase targets resolve
that same brief. [Impeccable workflow](docs/design-system/impeccable-workflow.md)
defines critique, evidence, reuse and implementation approval boundaries.
