# Assessment B — isolated source and rendered evidence

Date: 2026-10-20. Target: `src/components/design-lab/design-lab.tsx`; slug `src-components-design-lab-design-lab-tsx`. Reviewer did not receive Assessment A findings. Parent confirmed A complete before B delivery. No ignore file existed. No application source edits.

## Environment and evidence

Existing loopback Next development server, `http://127.0.0.1:3100/design-lab`. Fresh headless native Google Chrome pages driven using the already installed Playwright Core from the adjacent biwengerstats-next checkout. Device scale 1, no network/CPU throttling. Synthetic fixtures only. Screenshots under `evidence/before/`: desktop-1440 (1440×1000 viewport), desktop-1920 (1920×1080), inspector-1440, search, search-no-results, dialog, mobile-390 (390×844), mobile-inspector. Full-page screenshots intentionally include below-fold content. Chromium only in this assessment; no claim of WebKit/live VoiceOver/GPU profiling.

Observed no JavaScript page errors and no external network requests during the captured interactions. No horizontal overflow at 1440 or 390. At desktop1440 the document is 1087px tall for a 1000px viewport; task surface starts y307.5, is717px high, and task rows are58px each. These are layout measurements, not performance timings.

## Confirmed issues and recommendations

1. **P1 mobile inspector overlay keyboard boundary.** Mobile inspector is fixed at x20,y20,w350,h804 but remains a plain `<aside>` with no backdrop/inert/focus containment. After opening, Tab visits task actions, Close, then leaves the inspector and eventually focuses the underlying project selector. It reads visually as a modal overlay while behaving as a nonmodal document region. Keep desktop inspector nonmodal; on mobile use an accessible dialog presentation with scroll containment and restored row focus, or redesign as a genuinely in-flow inspector. Source: `compositions/project.tsx` TaskInspector and responsive workspace.css.
2. **P2 search result handoff does not focus inspector.** Selecting a task from the list focuses the inspector correctly; selecting a search result closes the dialog and restores focus to the Search tasks trigger rather than the newly opened inspector. Source: design-lab.tsx search result onClick calls setSelected directly, bypassing selectTask. Use explicit on-close focus coordination and test both entry points.
3. **P2 secondary text is physically undersized.** Browser detector found20 undersized functional-text and16 tiny-body-text findings in mobile inspector state. Examples:9px activity timestamps/Illustrative,10px inspector metadata/task IDs/repository,9px lab label. On desktop this creates a striking mismatch between large overall composition and delicate functional text. Increase functional metadata to11–12px, activity body12–13px, keep row titles legible, and reduce redundant explanatory content rather than shrink type. Source: `compositions/workspace.css` numerous explicit9/10px declarations, including lines32/100/157/192/237/332/344/354/387/416/447 in baseline.
4. **P2 composition prioritizes prototype narration over working context.** Screenshot1440 has307px before the task surface; list repeats project repository below an explanatory 'A focused place to build' block. Prominent diagonal backdrop competes with the toolbar edge. Preserve olive material/chrome and stable dark data surface, but compact top context, remove duplicated repository/narrative block, and tune backdrop contrast. This is design judgment grounded in screenshots, not a functional defect.
5. **P2 command search lacks expected command interaction.** Search is an accessible dialog with input and independently tabbable results, not a combobox/listbox command pattern. Typing matches filters correctly; no results gives clear message; Escape restores trigger. There is no implemented ArrowDown/ArrowUp/Enter active-result handling, so keyboard users need Tab through results. Either clearly treat as a filter dialog or implement appropriate active-result pattern with existing Base UI primitives. No new command dependency necessary merely to improve this.

## Detector provenance and false positives

Scoped CLI: `node ~/.agents/skills/impeccable/scripts/detect.mjs --json src/components/design-lab` succeeded with `[]` (0 findings). TSX static scan cannot evaluate computed CSS; it does not establish visual quality.

Browser: injected bundled `detect-antipatterns-browser.js` successfully via Playwright addScriptTag and called `window.impeccableScan()` after mobile inspector opened. Result:29 element groups;38 findings:20 undersized-ui-text,16 tiny-text,1 gradient-text,1 marquee. Last two are inspector overlay UI injection/development-tool artifacts, not application markup (there is no app marquee/gradient-clipped text). Text findings require human context and are advisory, not automatic WCAG violations. No contrast ratio is claimed from these outputs.

The injected scan ran in a headless page. **No user-visible Human-tab overlay exists or is claimed.** Native CUA is not used in this independent assessment; direct Playwright was the established working rendering path. Live Impeccable server was not needed/started. Existing app dev server was left running intentionally for the continuing authorized implementation. Temporary scripts/results live in OS /tmp and contain synthetic data only; parent may remove after synthesis.

## Preserve

Actual Liqui materials and Base UI dialogs/popovers; opaque reading/list surfaces; restrained status indicators; local-only synthetic disclosure; no perpetual animation; straightforward project switcher/task list; working list-to-inspector focus and Escape restoration. Improve these assets rather than replace the visual direction.
