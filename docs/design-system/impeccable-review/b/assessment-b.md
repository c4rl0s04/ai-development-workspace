# Assessment B — independent detector and browser evidence

Targets: `src/components/design-lab/design-lab.tsx`, `src/components/design-system/compositions/workflow.tsx`; live routes `/design-lab` and `/design-lab/kanban` on existing port 3100. Audit only; no application source edits or installs. No Assessment A or prior critique was read.

## Deterministic evidence

New launcher `/Users/carlosandreshuete/.agents/skills/impeccable/scripts/impeccable detect --json` scanned both markup targets in one call. Output `[]`: zero CLI findings (see `detect.json`). This is a narrow markup scan, not proof that composed typography/accessibility are clean.

Live detector injection succeeded in a disposable headless Chromium context after document-title and script mutation preflight. Each route logged `[impeccable] 3 anti-patterns found`: two `tiny body text`, one `undersized functional text`. Overlay DOM labels confirm those rule names (`overlay-details.json`). These six route-level detections likely include repeated shared shell elements; do not report them as six distinct source problems. Console does not identify source locations; no unsupported line mapping is asserted. The system font family is intentional platform typography, not a detector finding.

No human-visible overlay exists: browser was headless and contexts were closed. Native CUA was unavailable as reported in task context, so existing Playwright Core and installed Chrome were used. Only the two routes composing the target were injected, rather than expanding to an unrelated third page.

## Browser checks

- Fresh context, 1440×1000: both routes have no document horizontal overflow. Heading computed family `-apple-system, "system-ui", "Segoe UI", sans-serif`; H1 26px/600; board stage headings 12px/500. Desktop screenshots saved.
- Clean, uninjected 720px viewport (200% width-equivalent from 1440) and 390px mobile: `documentElement.scrollWidth === innerWidth` for both Atlas initial views and Orbit attention views. `overlay-details.json` and `clean-checks.json` are authoritative. Initial `browser.json` overflow readings at these widths were contaminated by detector overlays and must be discarded; they are not application overflow bugs. Width reduction is an equivalent responsive reflow check, not literal browser zoom.
- Default computed transitions on sidebar/route/rows/cards are 120ms; select/primary button 150ms. Reduced-motion in clean pages produces no nonzero computed transitions or animation durations anywhere. Initial overlay animations in `browser.json` belong to detector code, not the app.
- Mobile focus: first Tab focuses `Skip to tasks`, visible 2px solid rgb(183,210,255) outline. This confirms skip-link focus only, not a full keyboard-flow audit.
- Mobile targets measured: New task 98×27; Search 36×36; Material and display settings 36×36; Component library 133×27. These fall below the skill's 44×44 target-size recommendation (P2 usability issue; 44px is not being asserted as the WCAG AA minimum). Hidden 1×1 focus guards and offscreen skip link are excluded as false-positive targets.
- Sidebar selected filters expose `aria-pressed`, not `aria-current`, matching button semantics. Clicking Needs attention selects it and unselects All tasks/All stages. Both label and active styling update.
- Switching project Atlas→Orbit while attention selected preserves attention, updates heading and counts (8→3 all; 2→1 attention), and leaves exactly one selected filter. Source resets selected task and query on project change; it intentionally does not reset attention. Cross-route anchor navigation remounts component state (source-local useState), so project/filter persistence across list/board is absent. This is a review decision rather than automatically a bug in a local demo.
- Mobile board after switching to Orbit with attention selected defaults to Backlog (0) and displays `No tasks in this stage` while toolbar says Needs attention 1. The user must use View stage to find the matching task. Screenshot `board-390-clean.png` is concrete evidence; P2 discoverability candidate.

## Limits and cleanup

No contrast ratio claim, screen reader audit, actual 200% browser zoom, or full focus trap flow is inferred. Six initial screenshots and four clean screenshots plus three JSON evidence files are retained. Initial post-injection mobile images are diagnostic only; use `*-clean.png` for app layout judgments. Temporary scripts lived in `/tmp` and are removed after this report. Both background detector server starts recorded ports/PIDs (35446 then 36420, port 8400), and both were stopped with `live-server stop --keep-inject`. Existing application server on 3100 was preserved. No source injection or HTML cleanup mutation occurred.
