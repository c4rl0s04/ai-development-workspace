# Assessment A — independent product craft review

Date: 2026-10-20. Target: existing olive Projects design lab. This assessment was completed without Assessment B or detector findings. Application code was not changed.

## Evidence and limits

Inspected source and rendered screenshots from `~/Documents/Projects/ai-development-workspace-reviews/m1.2.2-liquid-glass-foundation/interaction-regression/`: `desktop-1440.png`, `desktop-1920.png`, `mobile-390.png`, and `new-task-dialog.png`. These are existing rendered evidence, not newly captured measurements. CUA inventory currently exposes native apps but no browser surfaces; this assessment therefore does not claim fresh live browser interaction validation. Source-inspected behavior is explicitly distinguished below. Parent validation should repeat interactions on the running page.

## Specificity verdict

A recognizable, warm olive material system and list/inspector composition distinguish this from the production CRUD interface. However, the content is still primarily *about designing an interface*: “A quieter place to build ambitious software”, “A focused place to build”, and a persistent “Built for deliberate work” sidebar manifesto. The result reads as a polished design demonstration rather than a tool being used. Keep the palette and material boundaries; remove product-marketing copy from the work surface and reserve one concise demo disclaimer for provenance. Do not add more panels, metrics or features.

## Strengths worth preserving

1. Glass is mostly application chrome; solid list/inspector surfaces preserve task readability. The olive direction is coherent and should not be replaced.
2. Task identity, title and status are visible simultaneously. Selected-row treatment and adjacent inspector establish a useful spatial relationship.
3. The implementation has controlled composition contracts, genuine Base UI/Liqui behavior, explicit synthetic-data boundaries and opaque accessibility fallbacks. No redesign framework is needed.

## Ranked findings

| ID | Priority | Observation and evidence | Recommended focused change |
|---|---|---|---|
| A1 | P1 | Hierarchy is dominated by the decorative environment and project introduction. In the 1440 screenshot the first task starts around y=355, while broad diagonal luminous bands cross the header and background. At 1920, the same header occupies almost identical vertical space despite a much wider screen. `materials.css:6–43`; `workspace.css:136–210`; `design-lab.tsx:310–328`. | Reduce background edge contrast and upper-left brightness, compact the header/context zone, remove the large explanatory panel below tasks, and make the task list clearly the visual center. Keep enough variation behind the toolbar for optics. |
| A2 | P1 | Dense *information* is confused with tiny *text*. Many essential metadata rules remain 9–11px: inspector metadata, dependencies and timeline; toolbar and breadcrumb labels. `workspace.css:469–544`; `tokens.css:27` sets a 13px root on the theme. Existing 12–14px task text is readable but metadata becomes a texture at 1920. | Adopt explicit readable text roles: task/body about 14px, metadata/control labels about 12px, identifiers 11–12px; retain compact rows by removing duplicate secondary labels or reducing padding rather than shrinking text. Check actual rendered px, not only rem names. |
| A3 | P1 | Primary-action hierarchy is inverted. “New task” uses default glass while the project icon has the largest bright solid accent; the action is small and remote at far right. On mobile it breaks onto a separate line under the title. `design-lab.tsx:175–190`; `ProjectHeader` in `compositions/project.tsx:46–64`. | Give the existing primary action a restrained accent variant and align it to a deliberate header action slot. Reduce the project badge dominance. On mobile place the action in a compact, stable header row; do not simply float it beneath a wrapped subtitle. |
| A4 | P2 | Interaction handoffs are inconsistent in source. Clicking a task invokes `selectTask` and focuses the inspector, but clicking a search result only sets state (`design-lab.tsx:461–470`), so the dialog's restoration can return focus to the search trigger instead of the opened task. `selectTask` uses one animation frame, which depends on panel mount timing. | Specify and test a common selection handoff: dialog closes, inspector mounts, then focus its heading/panel. Escape closes only the topmost overlay; closing inspector restores the originating row, or an explicit fallback when filtered out. No forced focus on ordinary hover. |
| A5 | P2 | A “Mark for later” action emits a different claim (“marked for review locally”), while neither records a persistent selected state; the action popover also stays open. `design-lab.tsx:338–367`. Post-create feedback is far away in the bottom statusbar. Desktop visible screenshot shows a long audit disclaimer there. | Use one honest verb/result pair. Close action UI after acknowledgement. Provide local, concise feedback near the action or use the existing toast primitive, retaining accessible status announcements. Keep draft retention. Do not simulate actual saves or add fake workflow state. |

## Smaller craft issues

- Sidebar occupies full window height for only two navigation actions. Preserve its width and identity, but remove the low-value manifesto and avoid the feeling of a decorative empty column. A quiet bottom demo identity is sufficient.
- “Manual order” has a sort icon but no interaction (`design-lab.tsx:266–269`): style it as plain contextual text or remove it, rather than implying an unavailable control.
- The list footer says “Select a task to inspect” even while the inspector is open. Conditional contextual copy would be more precise.
- `Project tasks` and toolbar `All tasks` are valid but repeat the same meaning. Use one project-context label and one filter summary; avoid adding more taxonomy.
- The dialog screenshot shows underlying task text visibly crossing the reading area. Increase dialog material opacity/frost enough to eliminate high-frequency letter interference. It can retain glass edges without sacrificing reading stability.
- Mobile reserves a large amount of pre-list space for repeated brand/project/header context. A compact top context strip and one project heading should get the first task into view sooner, without inventing a separate application architecture.

## Cognitive load

Eight task rows are a meaningful work list, not a violation of a four-option menu heuristic. Visible decision clusters are appropriately small: two sidebar destinations, one primary action, two toolbar tools. The larger burden is redundant reading: project context appears in the switcher, breadcrumb, heading, repository line, list notes and inspector metadata. Remove repeated explanations before introducing progressive disclosure. Keep status text; color-only coding would increase memory burden.

## Nielsen heuristic assessment

Scores 0–4, where 4 is strong. These are qualitative source/screenshot assessments, not usability-study scores.

| Heuristic | Score | Rationale |
|---|---|---|
| Visibility of system status | 2 | Selection is clear; remote footer feedback and action wording are weak. |
| Match with real world | 3 | Project/task/repository terminology is familiar; design manifesto copy detracts. |
| User control and freedom | 3 | Clear inspector close, Escape handlers and retained draft; search handoff needs review. |
| Consistency and standards | 2 | Common primitives exist, but primary action, manual order and action-popover behavior vary. |
| Error prevention | 3 | Demo cannot write private data, blank task title prevented, draft retained. |
| Recognition over recall | 3 | Labels and adjacent inspector help; tiny metadata undermines scanability. |
| Flexibility and efficiency | 2 | Command shortcut exists; no claim of full keyboard-list navigation. |
| Aesthetic/minimalist design | 2 | Strong material direction, excessive explanatory/duplicated context. |
| Error recognition/recovery | n/a | Synthetic local interactions do not reproduce persistence failures. Preserve real form error logic when migrating. |
| Help/documentation | 3 | Synthetic scope clear, but too much explanation in everyday UI. |

## Emotional journey and persona risks

The initial impression is calm and crafted; locating useful work takes longer because decoration/context precedes it. Opening an inspector is the strongest moment. End-of-action acknowledgement is an emotional valley: submitting a demo form yields a distant “not saved” disclaimer instead of a tight local confirmation of the actual preview action. Keep honesty, improve placement and terminology.

A daily developer scans task identifiers/statuses repeatedly and needs stable metadata, not inspirational copy. A keyboard user needs reliable search-to-inspector focus. A mobile user needs less repeated context and a deliberate inspector return path. Do not optimize only a large desktop screenshot.

## Focused next iteration

1. Rebalance shell/header and tone down backdrop while preserving olive optics.
2. Normalize readable typography and task/metadata alignment.
3. Remove repeated marketing/demo explanations from the work surface.
4. Correct primary-action treatment, overlay reading opacity and action feedback.
5. Standardize selection/search/inspector focus and motion using existing primitives.
6. Render fresh desktop/mobile + search/dialog/inspector states. Review twice: first hierarchy/materials, then typography/interaction details. Verify unchanged production 404s.

Provocative review questions: If the backdrop and slogans disappeared, would the task workspace become easier to use? Is every bright element the next most important action? Can a keyboard user always explain where focus moved and why? These are decision tests, not requests to abandon the approved direction.
