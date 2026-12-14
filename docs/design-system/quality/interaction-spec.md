# Scoped design and interaction contract

**Historical M1.2.2 baseline:** retain these decisions for provenance. M1.2.3
graphite and its 180ms desktop inspector entrance supersede the olive palette
and no-slide inspector row below. Current authority is
[graphite workflow](../graphite-workflow.md) and the persisted surface brief.

Applies to the approved olive design lab only. Production `DESIGN.md` stays
unchanged. Mode: **Operate**. The owner is scanning project work repeatedly,
opening task context and returning to the list; the material must support that.

## Product-design principles

1. Work first: a task appears early in the viewport; no manifesto occupies the
   task reading surface. One compact local-demo disclosure is enough.
2. One primary action: use solid accent for the demo create entry, a smaller
   project mark and quiet secondary tools. Brightness encodes priority.
3. Readable density: body/task 14px, essential metadata >=12px, compact geometry.
   Status always includes text; On Hold/transition controls are not implemented.
4. Glass is chrome: stationary background structure supports refraction, while
   list/inspector/dialog reading areas carry stable dark surfaces.
5. State truth: a local acknowledgement never implies a saved record or workflow
   change. Keep retained input, honest disabled actions and explicit recovery.
6. Spatial continuity: task selection has one focus handoff, Escape closes the
   topmost context and returning restores a useful origin/fallback.
7. One component vocabulary: reuse the scoped design system. No new control or
   motion dependency is needed for this iteration.

## Behavior / motion matrix

Values are design targets, not measured GPU claims. CSS transform/opacity only
for deliberate movement; colour feedback is allowed. Reuse `--ws-duration-*` and
`--ws-ease`, with a strong ease-out (`cubic-bezier(.23,1,.32,1)`) for entrances.

| State | Behavior | Timing / technique |
|---|---|---|
| Hover | Quiet surface wash only on actionable elements | 120ms colour; pointer feedback, no lift or animated blur |
| Press | Immediate pressed state; small existing button compression | 100–120ms transform; never delays click |
| Keyboard focus | Visible outline and explicit accessible name | Immediate; no animation |
| Task/nav selection | Label/selected background changes; data does not cascade in | Immediate; no decorative reordering/stagger |
| Search | Cmd/Ctrl-K toggles; input stays focused; ArrowUp/Down select, Enter opens; zero results gives recovery | No search-dialog motion; frequent command interaction |
| Search cancellation | Discard temporary search text; leave list and current filter unchanged | Immediate |
| Search result open | Close search, clear incompatible list filter, mount inspector, then focus it after dialog close completes | State/ref handoff; no timeout guessed from animation duration |
| Inspector | Context beside list; smaller screen uses stable dismissible surface; close returns row or list fallback | Frequent selection: no slide/width animation |
| Dialog | Modal edit demo, title/description/label, trap focus, Escape/cancel retains draft, return trigger focus | 180ms opacity with tiny existing scale, strong ease-out; readable frost/tint |
| Popover/menu | Anchor to trigger; Menu for actions, Popover for settings/info; Escape returns trigger | 150ms transform/opacity at trigger origin; no overshoot |
| Loading | Real operations indicate pending state and reserve shape; this lab performs no fake loading | Static skeleton; never fake network/agent execution |
| Feedback | Named local action, visible status near work; no misleading saved/review claim | Immediate announcement; no confetti |
| Reduced motion | Same affordances, static state changes | Disable movement/entrance transitions |
| Reduced transparency / contrast | Opaque surfaces and full text labels, regardless of manual optical choice | Existing media query + material preference safeguard |

No library upgrade or spring engine is justified. Native Apple motion and generic
animation recipes can conflict; frequency and user intent decide. The existing
Animate skill recommends no animation for frequent keyboard commands; we adopt
that for search. Mobile drawer gestures and Kanban movement are deferred.

## Repeatable process for future agents

1. Read product truth, scoped visual authority, component inventory and explicit
   milestone boundaries. Do not reset the design direction.
2. Name the task and the single highest-impact usability defect before editing.
3. Capture a fresh baseline: desktop/mobile plus the relevant interaction state.
   Attribute references by product/state/problem, not adjectives.
4. Independently assess product craft before reading detector results. Record
   source, screenshot and interaction evidence; label hypotheses.
5. Choose a small batch of changes mapped to findings. Reject a new package if
   existing primitives already solve the behavior.
6. Render the changed states at the same sizes. Review hierarchy/materials first,
   then reading/focus/recovery. Document any bounded correction and confirm it.
7. Run focused regressions and the existing build/HTTP guard suite. Retain before
   images. Report measured results separately from inferred benefits.
8. Stop at the agreed scope. Human review selects release; no aesthetic iteration
   authorizes production-page, auth, database or cloud changes.
