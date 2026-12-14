Method: dual-agent (A: /root/impeccable_review_a · B: /root/impeccable_review_b)

# Impeccable integration and design review

2026-10-20. Branch `spike/m1-liquid-glass-ui`, existing experimental worktree.
Audit/context maintenance only. No application TSX/CSS, dependency, production,
authentication, persistence or cloud changes made in this review.

## Setup verdict

Impeccable4.7.0 is installed at `/Users/carlosandreshuete/.agents/skills/impeccable`.
The current native launcher works. Hook status: enabled by defaults, local consent
accepted, no ignores/env override. Codex manifest references a real executable
for PostToolUse and Stop. A manual synthetic PostToolUse invocation returned
`Design hook scanned ...workflow.tsx. No deterministic design-quality issues
found` without a UI edit. This verifies the scan entry point and configuration;
it does not prove native Codex dispatch. `/hooks` may require approval in the
host. `.codex/` is ignored, so the setup is local, not portable repository policy.
Shell-based changes may bypass the matcher and require a manual scan.

Root PRODUCT.md and DESIGN.md are preserved and extended with explicit lab scope.
A persisted Operate-mode surface brief maps Projects, board and showcase, verified
by reading both primary and related targets. Canonical tokens remain in source.
Historical olive guidance is annotated rather than deleted. `doctor` now reports
only `config-build-path-unset`: a future Persuade/Experience comp preference, not
an obstacle to this code-led Operate lab. No unrelated preference was invented.

See [repeatable workflow](../impeccable-workflow.md) for setup, command selection,
component reuse, evidence, approval and future-agent requirements.

## Design specificity and health

The material system is coherent and appropriate: quiet graphite reading layers,
restrained steel controls, meaningful task identifiers, repository context and
adjacent inspection. Preserve it. Product character currently comes more from
material than supervised-development information architecture. A more elaborate
wallpaper or another typeface will not solve the real continuity problems.

Qualitative heuristic scores apply to this synthetic prototype, not production
readiness, study participants or measured accessibility. AssessmentA scored:

| Heuristic | Score | Reason |
|---|---:|---|
| Status visibility |3| Selection/counts clear; lane/filter empty-state mismatch |
| Match with real world |3| Familiar task vocabulary; hold/count semantics need clarity |
| Control/freedom |3| Escape/cancel work; route navigation resets scope |
| Consistency |3| Shared components; route/view/filter distinctions blur |
| Error prevention |3| Honest demo actions and nonblank title guard |
| Recognition |3| Visible labels; board reflow increases spatial recall |
| Efficiency |2| Search accelerator; inspection reorganizes overview |
| Minimalism |3| Stable content; mobile context precedes useful work |
| Error recovery |3| Local no-results recovery and draft retention; no backend assessment |
| Help |2| Search guidance present; hold/filter behavior incompletely explained |
| **Total** |**28/40 — Good**| Subjective baseline; not directly comparable with prior23/36 |

## Evidence and methodology

AssessmentA completed before detector evidence entered synthesis. Each agent used
its own fresh headless Chromium context and did not read the other's findings.
A inspected1440/1920 desktop and390mobile plus inspectors; B measured1440,
390 and720 responsive width.720 is width-equivalent to1440 at200%, not literal
browser zoom. Existing Playwright Core/Chrome were reused; no installs. Fresh
WebKit was not run for this review; M1.2.3 WebKit evidence remains historical.

CLI detector on both markup targets: **0 findings**. Live injection succeeded on
both routes, reporting **3 findings per route** (two tiny-body-text and one
undersized-functional-text). They involve shared shell output and are not six
unique source defects. No reliable source-line mapping/contrast ratios were
provided by the overlay. Initial injected mobile overflow/motion readings were
contaminated by detector markup; clean uninjected captures/checks show no
application document overflow at390/720/1440. Do not call detector artifacts app
bugs. See [B evidence](b/assessment-b.md).

Computed H1 system sans26px/600; board heading12px/500. Default control
transitions120–150ms; reduced-motion clean pages have no nonzero computed
transition/animation durations. A observed desktop inspector entrance settling
and Escape focus restoration. These are behavior/style observations, not FPS,
GPU or input-latency benchmarks.

## Prioritized recommendations — no fixes applied

All priorities below concern the local design system before broader adoption;
there is no confirmed P0/P1 blocker in the audited synthetic scope.

| ID | Priority | Confirmed problem and evidence | Recommended next change | Size |
|---|---|---|---|---|
| R1 |P2, first| At1920, opening inspector changes board8→4 columns and moves four stages to another row; `workflow.css:138–145`, A board before/settled inspector screenshots | Preserve stage geometry during inspection; test reserved space or overlay detail against stable lane positions. Fix topology before animating it |M|
| R2 |P2| Mobile Orbit + Needs attention1 shows Backlog0/no tasks. `workflow.tsx:70–75,89–102`; B `board-390-clean.png` | Reconcile lane with project/filter, or make visible recovery point directly to populated stage; preserve explicit stage choice where useful |S|
| R3 |P2| Route anchor and component-local state reset project/filter on list↔board; `design-lab.tsx:66–70,157–164` | Make representations share explicit scope, e.g. route/query state; distinguish view navigation from filters |S/M|
| R4 |P2| Mobile New task98×27, search/settings36×36; inspector close34×34 and actions36×36 | Enlarge hit boxes to44px recommendation without enlarging all visual glyphs; make modal close recognizable. This is not an asserted WCAG AA minimum violation |S|
| R5 |P2| Mobile first work roughly382px list/~560px initial board; repeated project/chrome regions, A390 captures | Consolidate context/switcher, subordinate lab-library link, align stage control with toolbar. Preserve readable type instead of shrinking it |M|
| R6 |P2 clarity| Held Backlog task excluded from Backlog lane count while shown under On Hold; `workflow-model.ts:19–20`, `workflow.tsx:95,102` | Explain whether counts mean visible unheld cards or all stage membership; test that interpretation across list/board/mobile |S|
| R7 |P3| 12px stage labels approach card metadata hierarchy; mobile nav11px, control text12px; detector small-text advisories | Tune existing type roles/weights and hit geometry, especially mobile; no new font family or blanket16px expansion |S|
| R8 |P3| Material/ribbons carry more product character than workflow context; replicated demo disclosures occupy space | Quiet or consolidate non-task chrome only after continuity fixes; retain genuine glass/stable reading distinction |S|

R6 is deliberately narrower than AssessmentA's initial P1 interpretation. Exact
specification permits projecting held work into an additional view while showing
the underlying stage; resuming restores display. Current source retains stage
and labels held cards accordingly. Duplicate cards are not required by the spec.
This is a usability/counting decision, not a confirmed architecture violation.

### What remains strong

- Liqui in navigation/tools, stable solid reading regions; no indiscriminate blur.
- System typography, compact rows, text statuses plus symbols/selection edge.
- Shared primitives and controlled inspector; no need for another UI framework.
- Immediate search and focused keyboard return; reduced-motion behavior holds.
- Honest synthetic scope, no simulated saves/transitions/execution.

### Layout, typography and motion judgment

The biggest layout problem is continuity, not whitespace quantity. Eight stages
are domain structure, not eight options to delete because of a generic cognitive
load rule. Grouping and stable positions should reduce recall. Do not add FLIP or
springs to disguise lanes moving after selection. Preserve fast hover/selection,
no animated blur/backdrop and no staggered task reveals. Current180ms entry and
immediate close are defensible; frequent selection deserves restraint. Later
navigation continuity should preserve scope first, then use minimal transition
feedback. There is no evidence warranting a motion dependency.

The existing sans family fits. Do not replace it for novelty. Narrow cards create
multiline titles; geometry and hierarchy should be tested before changing type.
A future long specification needs a proper reading surface rather than ever
smaller inspector text. No unmeasured font/performance benefit is claimed.

## Cognitive load, personas and emotional journey

AssessmentA found moderate load (three partial/failing checks): mobile context
stack, stage/filter recognition and spatial recall during reflow. Grouping and
progressive disclosure otherwise work. Reassuring detail/focus return is the
strong moment; lost scope/empty stage is the valley.

- Frequent developer: search helps, but lane relocation and scope reset interrupt
  repeated scan→inspect→compare. Address R1/R3 first.
- Keyboard/low-vision owner: labels/focus help; retain them while improving mobile
  target geometry. Screen-reader and formal contrast testing remain pending.
- Distracted mobile owner: repeated context delays work; attention count followed
  by an empty lane is misleading. Address R2/R4/R5.

## Recommended sequence after separate implementation approval

1. `$impeccable layout`/`harden`: stable board inspection and scope/lane recovery.
2. `$impeccable adapt`/`typeset`: mobile target geometry, context density and role
   consistency using existing primitives/tokens.
3. `$impeccable animate`: only named continuity gaps still present afterward.
4. `$impeccable polish`: one bounded rendered confirmation and full executable
   validation. No redesign or dependency work is implied by these commands.

This review does not authorize those changes. Keep production pages, private
services, cloud resources and the independent MCP experiment outside the lab.

## Verification limits and run notes

Screenshots and full independent assessments are retained under `a/`, `b/` and
`assessment-a.md`. No actual200% zoom, physical Safari, screen reader, full
contrast audit, low-end GPU or production performance assessment occurred.
No new broad ignores were added; no critique ignore list existed. Source target
slug: `src-components-design-lab-design-lab-tsx`. Browser overlay existed only in
headless disposable pages, not a user-visible browser. Native browser fallback:
existing Playwright. Both critique detector servers stopped with `--keep-inject`;
temporary scripts removed and existing application server3100 preserved.

Questions skipped: the user explicitly requested review-only output and a stop
before implementation; priorities are proposed for review, not a new design choice.
