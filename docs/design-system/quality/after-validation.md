# Independent AFTER browser validation

2026-10-20. Existing dev server on127.0.0.1:3100. Chrome native headless and cached Playwright WebKit2248; Playwright Core reused from adjacent repository, no installed dependencies. Fresh browser contexts, synthetic fixtures, viewport/deviceScale1, no throttling. See `evidence/after/browser-results.json` and PNGs. Last capture includes parent's final sidebar/counter/input-focus correction. No app source edits by reviewer.

## Both engines: passed

- Search typing does not alter underlying8-row project list; no-results message displays; clearing restores8results.
- ArrowDown then Enter selects matching task. After dialog close animation completes, focus is the Task ATL-23 inspector, not Search trigger.
- Task contextual action closes menu (`aria-expanded=false`, popup not visible) and announces 'Reference: ATL-23 … No task changed.' A keep-mounted menu element remaining in DOM is not an open-menu defect.
- Create draft survives Cancel/reopen.
- At390px inspector has dialog semantics/accessible labelled-by.15successive Tab presses remain inside dialog; Escape closes and restores task-row focus. Checks sample70ms after each key so Base UI's temporary focus-guard transfer is allowed to complete.
- No horizontal overflow at390px or320px.
- Reduced-motion emulation matches; forced-colors state captured separately. These confirm environment/rendering, not a full assistive-technology or contrast audit.
- No JavaScript page errors and no external network requests during all exercised flows.

## Like-for-like layout measurements (Chrome1440×1000)

| Metric | BEFORE | AFTER |
|---|---:|---:|
| Task surface top |307.55px|279.19px|
| Document height |1087px|1000px|
| Task surface height |717px|556px|
| Task row height |58px|58px|
| Task identifier font |10px baselineCSS|12px computed|

WebKit AFTER task top279px, document1000px, row58px, identifier12px. These are spatial measurements, not speed/Core Web Vitals benchmarks.

## Visual review

Both engines captured desktop1440/1920, inspector, search, no-results, dialog, fresh-load mobile390, mobile inspector and320reduced/high-contrast. All overlay PNGs wait650–700ms after state changes. Settled create dialog verified opacity1 with no `data-starting-style`; reading layer does not show underlying text. Initial transient captures were replaced, not treated as defects. Fresh mobile captures have no previous action notice.

The revised top hierarchy and task columns are clearer; project context is compact, text remains readable, reading surfaces are stable, and material differentiation survives the WebKit frosted fallback. Olive identity remains intact. No further blocking source defect found in bounded flows.

## Limits

No physical Safari/iPhone, Firefox, screen-reader,200%zoom, real user input timing, paint/GPU or INP profiling. Reduced/high-contrast PNG requires human inspection, not a certified accessibility claim. Detector was not rerun; original independent Assessment B scan retained. Existing dev server preserved. Browser processes created by scripts closed after tests.

## Mobile visual correction and final proof

A follow-up human screenshot review correctly found that the initial focus-only assertions had missed a visually absent mobile inspector. The initial 'no further blocking source defect' statement above is superseded by this correction record. Two style interactions caused the defect: legacy inspector z-index80 placed it beneath backdrop200, and the centered popup's individual CSS `translate` displaced it to x−171/y−398 even when `transform:none`. Parent corrected mobile layer ordering and explicitly reset individual translation. Reviewer made no application edits.

Final Chromium **and** WebKit at390×844: dialog rect x12,y12,width366,height820; computed z-index201, translate0px, opacity1. `document.elementFromPoint(195,150)` is inside the dialog in both engines. Each passed15settled Tab steps confined to dialog and Escape restoring task row. Fresh fullpage and viewport mobile-inspector PNGs now show the complete visible reading panel and supersede earlier captures. This adds actual visibility/hit-testing evidence rather than inferring visibility from focus containment.

Reproducible archived scripts: `evidence/after/verify.cjs.txt` (interaction pass) and `mobile-geometry.cjs.txt` (final geometry/focus proof). Their absolute Playwright/browser paths are environment-specific. Run from the experimental worktree with `node docs/design-system/quality/evidence/after/mobile-geometry.cjs.txt` while devserver3100 is running. Scripts are archived as text to avoid introducing an environment-specific CI dependency.
