# Foundation validation — 2026-10-19

Environment: local macOS, Node **24.21.0**, npm **11.19.0**, Next development
server on loopback port 3100. No hosted session, private records or environment
credentials used. Existing locally installed browser tooling was reused without
adding a project dependency.

## Automated checks

| Check | Result |
|---|---|
| Formatting check | PASS |
| Biome lint | PASS, no findings |
| Next type generation + TypeScript | PASS |
| Unit/render tests | **23 passed**, 0 failed |
| Production build | PASS |
| Built-server HTTP checks | **2 passed**, 0 failed |
| Production lab HTML/RSC | Both `/design-lab` and `/design-lab/components` return 404 without fixture content |
| Scoped Impeccable mechanical detector | No findings |
| Git diff whitespace | PASS |

New unit coverage checks semantic controls, accessible action names, safe button
type, textarea error linkage, retained initial input, badge variant, decorative
skeleton and breadcrumb current-page semantics. Existing owner checks, Origin,
form recovery and service authorization tests remain intact. HTTP tests use the
existing mock Auth issuer, not a claim of live GitHub authentication validation.
No auth, database, service, migration, Proxy or real application page was changed.
Database integration was not rerun for this presentation-only change.

## Rendered browser evidence

Chrome **155.0.8059.80** and WebKit **26.0**, local headless desktop rendering,
normal network settings without artificial throttling. Screenshots are synthetic
fixtures. WebKit is engine coverage, not a claim of a physical Safari test.

Chrome assertions passed:

- Shared Projects task list, project switching, attention filter, selection, inspector
  dismissal and return to row focus, search, retained creation draft and demo submit
  without persistence (the original spike interaction regression was rerun).
- Checkbox toggle and Switch Space-key operation.
- Tabs click and arrow-key activation, with disabled future board tab.
- Actual dropdown and context menu open/dismiss.
- Base UI toast visible, Dialog open/Escape/trigger focus return, AlertDialog cancel.
- Tooltip hint rendered with keyboard focus. Base UI 1.9 intentionally treats
  tooltips as visual hints; tests do not assume a nonexistent tooltip ARIA role.
- Search empty state and recovery; composition inspector open/close.
- Showcase document has no horizontal overflow at **1920, 390 and 320 px**.
- More-contrast and reduced-motion: material tint opacity **1** and animation **none**.
- No page exceptions and no external requests in these journeys.

WebKit desktop rendered the complete showcase and exercised Dialog dismissal and
Switch toggling without page exceptions. Additional responsive evidence covers
Projects at 390/1920, mobile inspector, and WebKit showcase at 390 with no document
overflow. Captures include the full gallery, individual controls, Projects,
modal, inspector and mobile layouts.

Evidence folder, outside Git:
`~/Documents/Projects/ai-development-workspace-reviews/m1.2.2-liquid-glass-foundation/`.
It includes `results.json`, screenshots and the local verification scripts.
Those scripts reference the existing local Playwright installation; they are not
CI dependencies. Current unit/HTTP checks remain runnable from the repository.

## Growth and measurement limits

No new dependency/version changes in this foundation phase. The six original
spike packages and lockfile additions remain; eight more Liqui source families
use those same dependencies. No competing framework/optical engine was added.

A diagnostic comparison with the initial spike recorded development-mode Projects
scripts at **1,039,177 bytes / 19 requests**, versus **1,063,106 bytes / 23 requests**
now: **+23,929 bytes (~2.3%)**. Both use local Chrome at 1440 px; the captures are
not a controlled production benchmark and include Next development tooling.
The expanded component gallery intentionally loads additional UI families.

No production lab bundle baseline exists: both production lab URLs deliberately
serve 404. Do not infer a production transfer, GPU frame-time, INP or battery
improvement from these dev numbers. Tailwind scanning can also add generated
utility CSS even for unrendered components. Measure the actual adopted shell in a
separately approved production-like Preview before release, rather than claiming
zero production cost.

## Remaining human checks

- Physical Safari and Firefox; low-end/mobile GPU compositing and resize behavior.
- Screen-reader journeys, 200% zoom/text scaling, forced-colours and quantitative
  contrast across alternate backgrounds/palette experiments.
- Long real task names and production empty/error/conflict states during migration.
- Review theme tokens and component behavior before migrating authenticated pages.

No push, commit, deployment, cloud change or production-page migration performed.
