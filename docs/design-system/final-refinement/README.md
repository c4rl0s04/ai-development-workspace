# Final UX refinement and migration readiness

2026-10-20. Existing `spike/m1-liquid-glass-ui` worktree. Graphite/steel identity,
Liqui/Base UI and component showcase preserved. No production-page, auth,
persistence, dependency, cloud, MCP, push or deployment changes.

## Open locally

- http://127.0.0.1:3100/design-lab
- http://127.0.0.1:3100/design-lab/kanban
- http://127.0.0.1:3100/design-lab/components

## Implemented corrections

Desktop Kanban is one row of eight fixed256px lanes in a horizontally scrollable
viewport, beside a reserved340px detail rail. The rail has quiet selection help
when empty. This intentionally gives up some closed-board width to avoid every
inspection resizing or relocating stages. Below980px the rail yields to the
existing modal inspector; below650px the board uses a native populated-stage
selector rather than a miniaturized horizontal board. Scroll arrows and keyboard
Left/Right/Home/End are available on the named scroll region. Native Tab reaches
cards and restores focus after inspection.

Project, attention filter and stage are URL-backed using Next's search params,
native History integration and Link. No global state library/router.refresh was
added. Project/filter changes push history; derived stage recovery replaces the
current entry, preserving useful Back behavior. The lab-only view-state helper
validates values and never imports real services or accepts business identity.
Search/drafts/selected inspector remain transient. Browser Back clears transient
selection rather than letting it override restored scope.

Mobile removes brand/breadcrumb repetition, retains a compact project switcher,
and moves library navigation to the footer. Principal controls, tools and close
hit areas are44px. Visible Attention is shorter at320px; its accessible name
remains Needs attention. Task text is14px, essential labels12px and cards stay
256px on desktop, avoiding the old thin title stacks. Mobile close uses X.

On Hold remains a separate display projection: each held task appears once,
retains its underlying stage and is noted in that stage's header. Counts describe
unique visible tasks; the board explicitly explains that held cards are shown
only in On Hold. Dependencies are separate labels, not inferred active blockers
or real transition guards. There is no drag handler or mutation behavior.

Existing120–180ms restrained feedback remains. Fixed geometry comes before
animation. Reduced-motion now also covers portal roots, not only descendants:
the first review found that open dialog backdrop/popup roots otherwise retained
180ms transitions. No animation dependency or simulated async operation added.

## Two visual review passes and bounded corrections

1. Fresh baseline captured Projects/board1920/1440 and390/320 plus inspectors in
   `before/`. It shows the original1920 eight-to-four stage relocation.
2. Implementation render in `pass-1/` caught a surviving1700px specificity rule
   that still forced wrapping. Obsolete breakpoint rules were removed rather than
   stacking another specificity override. Review also moved the library out of
   mobile arrival path and identified the portal-root reduced-motion gap.
3. Confirmation in `after/` checks both engines and final targeted fixes. The
   parent inspected desktop open/closed, mobile board,320 list and modal images.
   No further aesthetic iteration is implied by these checks.

Representative comparisons:

- [Before1920 closed](before/kanban-1920-closed.png)
- [Before1920 open](before/kanban-1920-open.png)
- [After1920 closed at same scroll](after/board-1920-same-position-closed.png)
- [After1920 open at same scroll](after/board-1920-same-position-open.png)
- [After390 board](after/chromium-kanban-390.png)
- [Final320 attention recovery](after/chromium-320-final-attention.png)

See actual filenames in before/ if using an archived older capture script.

## Measured results

Same local app, fresh headless browser contexts, synthetic data. Chromium155 and
cached Playwright WebKit26, using existing PlaywrightCore1.58.2. Device scale1;
1920×1080,1440×1080 and390/320×844; no network throttling.

| Check | Before | Confirmed after |
|---|---|---|
|1920 stage rows, closed→open|1→2|1→1, both engines|
|Lane width|Changed with inspection|256px, every lane, open/closed|
|Horizontal scroll during inspection|Could reset with reflow|160→160→160, open/close, both engines|
|Keyboard ArrowRight|No dedicated board scrolling|160→430, both engines|
|First Projects task at390, Chrome|422.9px|314px, ~109px earlier|
|First Kanban card at390, Chrome|560.9px|443.4px, ~118px earlier|
|Mobile New task|27px high|44px high|
|Open-dialog reduced motion|2 animated roots found|0 nonzero durations, both engines|

These are geometry/style/behavior measures, not Web Vitals or GPU benchmarks.

`after/results.json` contains full matrix observations. Strict post-processing
asserted identical stage x/y/width open vsclosed, one stage row, unchanged scroll,
keyboard movement, no page errors, no mobile document overflow, visible/hit-testable
modal,12 Tab steps contained and Escape focus return. Navigation URLs retain
Orbit/attention/Review across list↔board, reload and Back. Search Arrow/Enter focus,
popover opening, creation dialog and draft retention passed.

Some raw results were sampled immediately after filter changes and before URL
reconciliation; they are not authoritative canonical-state failures. The final
waited assertions in `after/final-confirmation.json` establish Orbit +attention
resolves to Review with one matching card and canonical URL in both engines.
That file also supersedes the earlier Chromium reduced-motion2 reading, captured
before the portal-root correction. Evidence is retained rather than overwritten.

Actual browser zoom was attempted with Chromium Meta/Control+Equal shortcuts;
innerWidth/DPR/visualViewport.scale did not change. It is unsupported through this
headless control path. No CSS scale, CDP page magnification or viewport reduction
is presented as actual zoom validation. Manual200% browser zoom is a release gate.

## Automated checks and tooling

Node24.21.0/npm11.19.0. `format:check`, lint (no warnings), TypeScript,26unit/render
checks, production build and2built-server HTTP tests pass. The HTTP suite asserts
HTML/RSC404 for Projects, board and showcase in production. No database suite was
rerun for these UI-only changes. Existing authorization/form/persistence-service
regressions remain green; their application/infrastructure source was untouched.

Automatic Impeccable4.7 hook dispatch was actually observed after apply_patch
edits to workflow.tsx, design-lab.tsx, project.tsx and workspace.css, each yielding
the native scan acknowledgement. This is stronger evidence than the earlier
synthetic smoke test. No reinstall/reconfiguration was needed. Shell bulk edits
still receive a final explicit CLI scan, which returned zero findings. Zero
findings is not proof of design quality or WCAG conformance.

## Shared files and limits

Modified compositions: `workflow.tsx`, `workflow-model.ts`, `workflow.css`,
`project.tsx` (mobile close), `workspace.css` (portal reduced motion). New scoped
`refinement.css` owns compact context/targets. `design-lab/view-state.ts` is demo
state only; page adapters add Suspense for URL hooks after the production guard.
Two new regressions cover URL validation/round-trip and populated-lane recovery,
including unchanged authoritative stage and no held-task duplication.

Remaining: actual zoom, physical Safari/iPhone, VoiceOver/screen-reader flow,
Firefox, formal contrast/fallback tests across all backdrops, high-volume data,
low-end GPU and approved production-build responsiveness/bundle measurements.
No exactly-once mutations or real workflow behavior are claimed by a UI demo.

## Readiness recommendation

**Ready to begin a selective production frontend migration after human visual
approval; not ready for a blind spike merge or an automatic production release.**
The concrete usability blockers from this lab review have been corrected. Keep
real auth/persistence/form invariants and pass the remaining release checks on
fresh main. [Migration plan](../production-migration-plan.md) classifies unchanged
primitives, adapters and experimental-only code and gives ordered verification.
Kanban/workflow behavior remains M1.3, not part of M1.2 frontend migration.
