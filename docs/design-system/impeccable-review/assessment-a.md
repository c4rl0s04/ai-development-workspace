# Assessment A — independent design review

Method: isolated Assessment A agent; no Assessment B, detector output or prior review scores consumed. Target: `src/components/design-lab/design-lab.tsx`, `/design-lab`, `/design-lab/kanban`. Operate mode; synthetic local prototype. Browser: fresh headless Chrome context, 1440×1000, 1920×1000, 390×844. Screenshots in `a/` are full-page captures (mobile inspector occupies viewport; the long capture also shows the inert background below it). Production/backend capability is not scored as missing functionality.

## Design specificity

This is a coherent, authored material study with a useful product vocabulary: repository context, exact task identifiers, seven workflow stages, separate hold language, and adjacent task inspection. The graphite system is calm and the glass is confined mainly to tools. Nevertheless its visual signature belongs primarily to the material, rather than supervised development: the largest expressive elements are diagonal ribbons, rounded chrome and a generic “quieter place” tagline. A task manager for another technical product could reuse most of the composition. The opportunity is to make the distinction between stage, attention, held work and evidence legible in the topology itself before adding more decoration.

## Heuristics (0–4; higher is better)

| # | Heuristic | Score | Evidence / limitation |
|---|---|---:|---|
| 1 | Visibility of system status | 3 | Selection, counts, stage names and demo limits visible; stage counts hide held membership. |
| 2 | Match with real world | 3 | Useful technical owner vocabulary; “All stages” omits held task from its underlying stage. |
| 3 | User control and freedom | 3 | Inspector Escape returns focus to originating card on desktop; cancel/clear actions exist. Route switch resets context. |
| 4 | Consistency and standards | 3 | Strong reused shell and surfaces; navigation mixes a route and two filters with equal visual treatment. |
| 5 | Error prevention | 3 | Preview creation names its local limitation; nonblank requirement and disabled unsupported execution. No consequential mutation attempted. |
| 6 | Recognition rather than recall | 3 | Text status and explicit project context; board reflow and hidden mobile stage choices increase spatial recall. |
| 7 | Flexibility and efficiency | 2 | Cmd/Ctrl-K and search result arrow handling exist; repeated board inspection reorganizes the overview. |
| 8 | Aesthetic and minimalist design | 3 | Readable solid reading regions; mobile shell and repeated demo wording compete with work. |
| 9 | Error recovery | 3 | Local search has actionable empty state; creation draft retained on cancel per source. Backend errors are outside this prototype. |
| 10 | Help and documentation | 2 | Local warnings and search guidance are contextual; distinction between attention, hold and stage is incompletely taught. |
| | Total | **28/40 — Good** | Foundation holds; workflow representation and mobile ergonomics need another pass. |

## Strengths

- Reading surfaces remain stable graphite rather than refracting task text. `.lab-task-surface`, `.ws-task-card` and `.lab-inspector` form clear task→detail groups; `a/list-1440-inspector.png` shows a strong title/body/metadata hierarchy.
- Restraint suits repeated operation. The task rows do not hover-lift; selected state has an edge plus surface change, statuses have text and symbol, and primary create is the only solid accent. There is no page-load choreography.
- Desktop selection is a purposeful focus handoff. Browser check observed focus on `.lab-inspector`, Escape back on `.ws-task-card`; reduced-motion computed animation was `none`. Search stays immediate and offers a documented keyboard path.

## Priorities

### P1 — Make On Hold truly additional to the stage view

`workflow-model.ts:19–20` returns `On Hold` instead of the actual stage. `workflow.tsx:95,102` uses that exclusive lane for both counts and rendering. In `a/board-1920.png`, Backlog says 1 while ATL-17 is visibly marked `On Hold · Backlog` elsewhere; the list has two Backlog tasks. This is especially misleading on mobile, where selecting Backlog conceals the held Backlog task entirely. Although the status field is retained in data, the presentation does not preserve stage membership in its stage lane, conflicting with the project instruction that On Hold is an additional projected lane.

Keep held cards in their actual stage with a visible hold marker, and project them additionally in On Hold. Label counts so duplicated projections cannot be confused with total unique tasks. Suggested command: `$impeccable clarify` plus `$impeccable layout`.

### P2 — Preserve the board's spatial map during inspection

`workflow.css:140–145` changes eight columns to four when `.has-inspector` appears at 1920px. Compare `a/board-1920.png` with `a/board-1920-inspector-settled.png`: In progress, Review, Done and On Hold move to a second row merely because a card was selected. Four-column desktop already wraps the stage continuum at 1440px. This avoids overflow, as documented, but weakens the board's main benefit: scanning the workflow left to right. At 1920 the originally one-line task titles also become long narrow stacks.

Keep a stable lane geometry across selection (e.g. reserve detail space, use an overlay inspector over a fixed stage map, or explicitly group phases with stable boundaries). Do not solve it by adding a decorative layout animation: the issue is relocation. Suggested command: `$impeccable layout`.

### P2 — Increase mobile inspector and toolbar hit areas

Browser measured `.lab-inspector-toolbar` Task actions at **36×36px** and Close task inspector at **34×34px**, below the 44px mobile target. `project.tsx:174–182` uses an unfamiliar panel-collapse icon as the only visible exit label. `a/list-390-inspector.png` places both small controls together in the upper right. A one-handed user must reach across a near full-screen modal to close it.

Provide ≥44×44 hit boxes and a familiar X/visible Close treatment on mobile; preserve the precise accessible labels and Escape path. Enlarge mobile search/material hit areas consistently. Suggested command: `$impeccable adapt`.

### P2 — Shorten the mobile path from project context to actual work

At 390px `a/list-390.png` starts its task surface at ~382px; `a/board-390.png` starts its first card at ~560px. Brand, project switcher, three navigation choices, breadcrumb/component-library row, project heading, repository, toolbar, explanatory copy and lane selector precede the task. The header repeats the same project identity three times. Type itself stays legible (14px task names, 12px metadata), but the surrounding structure consumes most of the initial viewport.

Combine project identity/switcher in one compact region, treat lab-library navigation as secondary, and bring the stage selector adjacent to the workflow toolbar. Preserve clear labels rather than shrinking the type. `design-lab.tsx:156–240`, `workspace.css:1164–1211`, `workflow.tsx:85–99`. Suggested command: `$impeccable distill`.

### P2 — Preserve project/filter context when switching list and board

`design-lab.tsx:157–164` uses a plain route anchor, while `projectId`/`attention` are component-local state (lines 66–70). A route switch remounts the lab with Atlas/all tasks. The control sits beside filters as though it were simply another view of current work, yet loses the current scope. This makes a user rebuild context while comparing representations. Persist the selected synthetic scope in the route/query or explicitly communicate view-reset behavior; no backend is needed. Suggested command: `$impeccable harden`.

## Cognitive load

Checklist: chunking passes; grouping passes; hierarchy passes on desktop; one-decision-at-a-time partly fails on mobile due to stacked context and controls; minimal choices partly fails in eight-stage overview/select; working-memory continuity fails when board reflows or route resets scope; progressive disclosure passes for inspector/search/material settings. **3 failures/partial failures: moderate.** Eight lanes are a real domain requirement, not eight arbitrary actions to delete. Make phase grouping and stable position do the work. Inspector co-location is a strong antidote to context switching; preserve it.

## Persona red flags

- **Alex, frequent operator:** Opens a card to read dependencies, then the last four lanes move to another row at 1920. Switching view loses current scope. Cmd/Ctrl-K is a useful accelerator and should remain immediate.
- **Sam, keyboard/low-vision user:** Explicit status labels and selected edge help. The desktop Escape/focus round trip passed. Mobile close/actions have small hit areas; no physical screen-reader, 200% text or complete contrast claim is made.
- **Casey, distracted mobile owner:** Must scan roughly half a viewport of repeated context before first list task and more before board work, then use an upper-right 34px modal close. Stage selector is robust native UI but hides the overview until opened.

## Motion and typography

The 180ms six-pixel desktop inspector entrance (`workspace.css:1262–1273`) communicates neighboring detail and settles at opacity 1; the slightly dim `a/board-1440-inspector.png` was captured during entry, not evidence of a permanent contrast defect. Settled screenshot supplied. Reduced motion computes `none`; no looping background animation was observed. Closing immediately is appropriate. The material's GPU cost was not measured and should not be inferred from headless screenshots.

The single sans family is appropriate for technical operation. Hierarchy comes from weight/space rather than a gratuitous display face. Task/card text and 12px metadata are legible at tested sizes; very narrow 8-column cards cause 3-line titles at 1920, reducing density gains. The 340px inspector measure is short but readable for concise task context; long real specifications need a different reading surface. No type-family replacement is warranted.

## Emotional journey and minor observations

Opening is calm and credible; selected task detail gives reassuring continuity. The valley is repeated navigation when comparing board/list or mobile stages. The preview flow's honest “no task saved” result appropriately avoids false completion. The strongest ending is returning to the exact task and scope that initiated the action.

- Material controls expose implementation names (“Real Liqui rendering tiers”); fine for the lab, remove from future owner task flows.
- Multiple local-only disclosures are honest but can be consolidated, particularly on the board.
- The project tagline is pleasant but generic; actual project purpose would make this region useful.
- Mobile list rows remain comfortably large and do not require miniature text to fit.

Questions for synthesis: Should a held task disappear from the very stage the owner is checking? Is preserving eight lanes more valuable than preserving the user's spatial map? Can mobile open directly onto work with project context taking one compact row?

## Evidence boundaries

Read PRODUCT.md, DESIGN.md, design-system README, graphite workflow, interaction contract, critique/layout/typeset/animate references, current composition/state/CSS sources. Used existing Playwright-core and Chrome, no installs. Own fresh browser context closed after inspection; existing server retained. No UI source edits, cloud operations or data mutations. This report and screenshots only. Native device, actual screen-reader and performance tests remain outside this assessment.
