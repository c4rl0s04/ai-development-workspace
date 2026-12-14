---
target: Projects design lab
total_score: 23
max_score: 36
na_heuristics: 9
p0_count: 0
p1_count: 3
timestamp: 2026-10-19T22-44-59Z
slug: src-components-design-lab-design-lab-tsx
---

Method: dual-agent (A: /root/product_design_review · B: /root/render_evidence_review)

# Product-design quality iteration — M1.2.2

2026-10-20. Local branch `spike/m1-liquid-glass-ui`. Prototype:
http://127.0.0.1:3100/design-lab. Component showcase remains at
http://127.0.0.1:3100/design-lab/components.

## Verdict

The olive glass direction is worth preserving. The problem was not missing
libraries: decorative/explanatory hierarchy outweighed work, essential metadata
was too small, and overlay focus behavior was inconsistent. This iteration
changes those concrete problems rather than replacing the design language.

[Tooling proposal](tooling-proposal.md): reviewed with user authorization for the
two independent reviewers. Impeccable 4.0.4 was already installed; no skill,
package, browser integration, motion framework or registry dependency was added,
updated or removed. Use Impeccable for the process, Apple guidance for materials,
the current component system for implementation and existing Playwright for
rendered evidence. Avoid overlapping aesthetic/motion directors. Figma is
optional and its authentication is unverified, not a claimed capability.

## Independent critique and evidence

[Assessment A](assessment-a.md) reviewed product craft from existing rendered
screenshots and source, without detector/B findings. [Assessment B](assessment-b.md)
then provided fresh browser measurements and interaction evidence. A completed
before B findings entered synthesis. No ignore list existed for the target.

### Baseline heuristic judgment

Scores are qualitative 0–4 assessments of this synthetic prototype, not research
participants' ratings, WCAG certification or production acceptance.

| Heuristic | Score | Baseline issue |
|---|---|---|
| Visibility of status | 2 | Distant/misworded action acknowledgement |
| Match with real world | 3 | Familiar entities; explanatory slogans compete |
| Control and freedom | 3 | Draft retained, but mobile overlay boundary weak |
| Consistency | 2 | Action hierarchy and focus handoffs differ |
| Error prevention | 3 | Demo cannot write records; blank title prevented |
| Recognition | 3 | Visible identities/status, undersized metadata |
| Efficiency | 2 | Shortcut exists; arrow-result navigation missing |
| Aesthetic/minimalism | 2 | Coherent palette, excessive repeated context |
| Error recovery | n/a | No real persistence failures are simulated |
| Help | 3 | Honest scope but excessive explanation |
| **Total** | **23/36** | Baseline judgment; no invented post-change usability score |

Static detector: **0 findings**. Rendered detector: **38 findings**, comprising
36 advisory text-size warnings and two development/injection artifacts. These
are not automatic contrast/WCAG findings. This discrepancy is the lesson: a clean
static scan did not establish readable hierarchy or correct focus behavior.

### Ranked findings and decisions

| ID | Priority | Evidence / user cost | Implemented response |
|---|---|---|---|
| Q1 | P1 | Fixed mobile inspector looked modal but Tab reached underlying controls; B's live browser sequence | Existing Base UI/Liqui Dialog on compact screens, with title/description, focus containment and explicit return; desktop remains a nonmodal aside |
| Q2 | P1 | Functional inspector metadata 9–10px in rendered evidence and CSS | Essential metadata/control labels now 12px; retain 14px task/body text and compact rows |
| Q3 | P1 | Task surface began y307.5; decorative backdrop/header/narrative competed with work | Quieter olive backdrop, smaller mark, compact header, remove repeated manifesto/repository panel, solid-accent primary action |
| Q4 | P2 | Search result restored Search trigger instead of selected task; no Arrow/Enter behavior | Independent project-search result set, native button keyboard navigation, close-complete inspector focus handoff, cancel preserves underlying view |
| Q5 | P2 | “Mark for later” reported “marked for review”; menu stayed open and acknowledgement sat at page bottom | Real Menu; honest “Show task reference”, automatic dismissal and visible status near work; demo form says previewed, not saved |

Source locations: `src/components/design-lab/design-lab.tsx`, shared
`compositions/project.tsx`, `compositions/workspace.css`, `theme/components.css`,
`theme/tokens.css`, and existing `ui/dialog.tsx`, `ui/input.tsx`, `ui/menu.tsx`,
`ui/popover.tsx`, `ui/select.tsx`. Source-line numbers shift during this local
iteration; the independent assessment preserves baseline references.

What remains: olive identity, genuine Liqui optics, solid data surfaces, shallow
navigation, controlled compositions, explicit synthetic scope and all production
route/security boundaries. No agent execution, Kanban or workflow behavior added.

### Persona checks

- Daily developer: task identities and statuses are easier to scan; repeated
  inspirational/demo copy removed. No claim of increased user productivity from
  a study or time-on-task benchmark.
- Keyboard user: project search accepts Arrow/Enter, search selection delivers
  focus to the inspector, mobile Tab is contained, Escape restores a task origin.
- Mobile reader: compact context gets to work sooner, metadata is readable and
  the visually modal inspector now has matching behavior. Small-device GPU and
  screen-reader testing remain pending.

## Two documented visual passes

### Pass 1 — before / independent critique

Fresh B captures at 1440×1000, 1920×1080 and 390×844, with inspector, search,
no-results and create dialog. See [before desktop](evidence/before/desktop-1440.png),
[before mobile](evidence/before/mobile-390.png), and
[before inspector](evidence/before/mobile-inspector.png). Source and interaction
findings were ranked before implementation; no detector-led aesthetic rewrite.

### Pass 2 — refined render / confirmation

Same states and dimensions captured after the focused batch. Parent visually
inspected desktop, selected task, mobile and dialog images. One bounded craft
correction fixed the sidebar identity position after removing its spacer,
replaced the nested square input outline with one surface focus ring and raised
remaining counters to 12px. A visual confirmation also exposed a genuine mobile layering defect: the old inspector z-index (80) put the new modal behind its backdrop (200). The mobile popup now explicitly uses layer 201 and overrides the centered popup’s individual translate; otherwise its bounding box was partly offscreen. Focus tests had passed despite the invisible panel; visible geometry and rendered evidence are required alongside keyboard assertions. A settled overlay capture was required: an initial
translucent image was mid-transition, not evidence of a final reading defect.

See [after desktop](evidence/after/desktop-1440.png),
[after inspector](evidence/after/inspector-1440.png),
[after mobile](evidence/after/mobile-390.png),
[after mobile inspector](evidence/after/mobile-inspector.png),
[after search](evidence/after/search.png), and
[after dialog](evidence/after/dialog.png).

### Measured layout changes

Same local Chrome, desktop viewport 1440×1000, normal unthrottled settings:

| Measurement | Before | After |
|---|---|---|
| Task surface top | 307.5px | 279.2px |
| Closed-view document height | 1087px | 1000px |
| Task row height | 58px | 58px |
| Sampled essential inspector metadata | 10px | 12px |

These are geometry/readability measurements, not TTFB, INP, GPU or production
speed benchmarks. Open inspector height can still require legitimate scrolling.
No production bundle/performance comparison is invented for a production-404 lab.

## Interaction and motion implementation

[Scoped design/interaction specification](interaction-spec.md) gives the behavior
matrix and reusable process. Frequent search and task selection are immediate;
no width/height animation, backdrop animation or data-row stagger. Dialogs use
180ms opacity/tiny-scale with a shared strong ease-out; menus/popovers use short
150ms trigger-origin transitions without bounce. Search overrides dialog motion.
The existing material fallback/reduced-motion rules remain active. Mobile Dialog
uses opaque reading material rather than a second animated optical layer.

Search deliberately retains native input/result-button semantics with explicit
arrow handling; it does not pretend to implement a full ARIA combobox. Existing
Base UI owns modal/menu focus behavior. No spring, drag or runner infrastructure
is introduced. Shared source adaptations retain upstream license/provenance.

## Verification and limits

Final automated validation: formatting, lint, Next type generation/TypeScript and
production build passed; **23 unit/render tests and 2 built-server HTTP tests
passed**, including both production HTML/RSC 404 guards. No DB integration suite
was rerun for these UI-only edits. The existing auth/service/form regressions
passed, and auth/backend/migration/real-page source has no diff.

Final results and interaction assertions are recorded in
[after validation](after-validation.md). Existing tests/build and both production
HTML/RSC 404 guards are retained. Browser evidence uses synthetic local data only.
No external requests or private API/database operations were observed.

Remaining: physical Safari/Firefox, VoiceOver/screen-reader journeys, 200% zoom,
forced colours and quantitative contrast on alternate backgrounds, low-end GPU,
long real data and approved production-like measurements. Mobbin/Refero gated
flows were not inspected; [reference library](references.md) distinguishes that
from the official Apple documentation and actual Linear/Raycast app screenshots.

## Future-agent acceptance checklist

- Read the scoped principles, source attribution and real milestone boundaries.
- Name the user task and observed problem before writing CSS.
- Use an existing component unless a concrete behavior is missing.
- Preserve before captures; use the same dimensions and settled states afterward.
- Check hover, keyboard focus, selection, no-results, cancel/draft retention and
  topmost-overlay dismissal. Test mobile behavior, not just its screenshot.
- Treat detector findings as leads; do not mistake zero findings for design quality.
- Report measurements separately from inference; no score or FPS invention.
- Stop after the focused batch and bounded confirmation; human visual review
  precedes any production migration or release.

Review questions for the next milestone: Does every bright element deserve its
priority? Can the selected task and return path be explained without memory?
Does removing an explanation improve the actual task? These guide autonomous
routine decisions; they do not authorize another direction or infrastructure work.
