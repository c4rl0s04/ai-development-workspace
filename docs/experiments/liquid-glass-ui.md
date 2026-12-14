# Liquid Glass UI integration spike — M1.2.2

## Scope and launch

Branch `spike/m1-liquid-glass-ui`, based on `origin/main` at
`8b7209c5e71fbbc5f4f82a7c37d735330a98b570` (merged M1.2.1).
Worktree: `~/Documents/Projects/ai-development-worktrees/m1-liquid-glass-ui`.

```sh
npm ci --ignore-scripts
npm run dev -- --port 3100
```

Open **http://127.0.0.1:3100/design-lab**. No environment file, authentication
configuration, database or connected service is necessary. The server binds
loopback. Synthetic fixtures, including repository references, stay in local
React state; refresh resets the interaction state. Nothing creates a real task.

The server page calls `notFound()` before importing the client component unless
`NODE_ENV` is `development`. There is no enabling query string or public flag.
Production HTML and RSC requests are checked for 404 and absence of lab content
in `tests/http.test.ts`. This prevents route access, rather than promising that
experimental source cannot appear in compiled static artifacts. Do not deploy
this experimental branch.

## Integration research and exact additions

Sources inspected on 2026-10-18:

- [Liqui quick start](https://liqui.design/docs),
  [source repository](https://github.com/leefanv/liqui-design).
- [shadcn Next.js setup](https://ui.shadcn.com/docs/installation/next) and
  [CLI](https://ui.shadcn.com/docs/cli).
- [glasscn](https://github.com/kostyniuk/glasscn-components): also Base UI and
  registry-distributed, MIT. No demonstrated need for a competing control set;
  not installed or copied.
- [21st community index](https://21st.dev/community/components): surveyed as
  inspiration only. No marketplace code or assets copied; no licensing assumed.

No existing `components.json` existed. Added a **Base UI (`base-nova`)** registry
configuration with aliases under `src/components/design-lab/`, and a separate
CSS target. No `shadcn init` or application-global style replacement was run.

Ran pinned `npx --yes shadcn@4.22.1 add <Liqui registry URLs> --dry-run`, then
`--diff src/components/design-lab/materials.css`. It proposed five source files,
four dependencies (including registry `cn`) and 29 CSS variables. The proposed
`:root`/`.dark` tokens would affect the application, so the reviewed sources were
incorporated explicitly with **scoped tokens** and a conventional `clsx` +
`tailwind-merge` helper instead of accepting those global changes.

Real registry source components: `button`, `select`, `popover`, `dialog`, from
`https://liqui.design/r/{name}.json`. Source repository reference:
`fae9f2de55d8a049d77bbaed80f46fa68ae92508`. MIT notice is retained at
`src/components/design-system/ui/LICENSE.liqui` and referenced in each source file.
Local adaptations: formatting, utility import aliases, `liqui-lab` classes and
dark-theme attributes on portal roots. Interaction anatomy and optical component
implementation remain upstream. No stock shadcn dashboard template is used;
shadcn supplies the registry/configuration foundation and Liqui's components
supply Base UI behavior and optics.

Pinned new runtime dependencies:

| Dependency | Version | Purpose |
| --- | --- | --- |
| `@base-ui/react` | `1.9.0` | Select, popover, dialog and button behavior/focus |
| `@liqui-design/glass` | `0.5.0` | Real glass surface, displacement-map generator/filter registry/fallbacks |
| `class-variance-authority` | `0.7.1` | Upstream button variants |
| `clsx` | `2.1.1` | Conditional classes |
| `tailwind-merge` | `3.7.0` | Upstream utility-class merging |
| `lucide-react` | `1.59.0` | Consistent tree-shaken interface icons |

React 19 is in both primary packages' peer ranges; Liqui requires Tailwind 4.
Node 24.21.0 and npm 11.19.0 are retained. The CLI was run via npx and is not an
application dependency. Installation scripts remain disabled. Installation audit
reported zero vulnerabilities. No motion library or second glass engine added.

## Screen and material system

A smoked olive architectural backdrop supplies stationary curved tonal seams
behind the floating chrome. This is a material test environment, not animation
or external wallpaper. A floating navigation slab and optically refracting tool
bar establish the chrome; project work remains on an almost-opaque reading
surface. A contextual inspector opens without replacing the list. This differs
from the earlier static concepts through actual refraction, real accessible
controls and a single coherent workspace rather than alternate dashboard grids.

- `LiquiGlass`: large sidebar uses frosted material; toolbar uses optical `auto`.
- Genuine Liqui glass button sits outside the toolbar, avoiding nested refracting
  surfaces. Select trigger uses cheap clear material within navigation; its popup
  is an independent lens. Popover and modal use upstream glass primitives.
- Inspector is a semi-opaque reading surface, not a second full-screen filter.
- Scoped semantic `--lab-*` and Liqui `--lq-*` tokens unify text, surfaces,
  selection, edges, shadows, focus and portal content. No root token injection.
- Optical dispersion is zero; no animated backdrop or infinite effects. Motion
  is short control feedback. User-selectable optical/frosted/opaque tiers allow
  direct comparison. More-contrast/reduced-transparency media queries force
  opaque tint; reduced-motion disables library transitions and entrance effects.
- Small screens retain a two-item navigation bar. Inspector becomes an explicit
  dismissible overlay; Escape closes it and returns focus to its task. It starts
  closed, so mobile work is not covered on initial load.

Interactions: project switch, project-local attention filter, task selection,
inspector dismissal, keyboard command search (Cmd/Ctrl-K), material popover,
task-action popover, local notice feedback, modal with validation/disabled submit
and draft retention. Future workflow statuses are **illustrative**; no transitions,
agent execution, approvals or backend operations are implemented.

## Validation

Verified with Node 24.21.0 / npm 11.19.0:

- Clean initial installation and pinned dependency installation: PASS, scripts disabled.
- Formatting, lint and TypeScript: PASS.
- Unit/render tests: **21 passed**, including synthetic search/project isolation and all existing authorization/form regressions.
- Production build: PASS.
- Built-server HTTP tests: **2 passed**, including production lab HTML/RSC 404.
- Impeccable scoped mechanical detector: no findings.
- Chrome 155.0.8059.80 rendered 1440×1050 and 1920×1150; mobile 390×844 and 320×740 had no horizontal document overflow.
- WebKit 26.0 rendered the desktop screen and opened/dismissed the real modal.
- Browser assertions passed: project switch, task select, attention filter, search, inspector Escape/focus return, draft retention, demo submit without changing task count, material switching and opaque high-contrast fallback. No page exceptions or external requests occurred in those journeys.
- Keyboard shortcut, Escape and focus return were exercised; a full screen-reader/accessibility audit remains outstanding.
- Screenshots include inspector open/closed, popover, search, create dialog, mobile and WebKit. The generic computer-use bridge failed, but existing local Playwright/Chrome/WebKit tooling successfully rendered the app; no browser dependency was installed in the project.
- Database integration tests were not rerun: no persistence, auth, adapter or migration implementation changed. Existing unit/HTTP security regressions passed; no live OAuth session was used for this synthetic lab.

Browser artifacts are outside Git at
`~/Documents/Projects/ai-development-workspace-reviews/m1.2.2-liquid-glass-spike/`.

## Compatibility, performance and adoption boundaries

Liqui uses canvas-generated displacement maps, a persistent SVG filter registry
and CSS backdrop filtering. Chromium gets optical refraction; upstream detects
Safari/Firefox and selects frosted glass. WebKit testing is not equivalent to
shipping Safari on physical Apple hardware. Firefox has not been rendered here.
Measured DOM tiers (with the settings popover open): optical has three refracting layers; frosted has zero; reduced transparency has zero refraction and zero backdrop-filter layers. WebKit produced zero refracting layers. These are rendering-structure measurements, not GPU frame-time measurements.

Repeated resizing can create additional cached map/filter variants; first-use
canvas generation and large backdrop-filter regions still need GPU profiling
before production adoption. The static background, small number of refracting
surfaces, zero chromatic dispersion and material fallback reduce the scope.

Installed kernel files: JS 27,973 bytes raw / 10,378 gzip; structural CSS 5,611
raw / 2,297 gzip. These are package-file sizes, **not** final route bundle sizes
or total Base UI cost. Dev transfer measurements include Next development tools;
a production lab benchmark is deliberately unavailable because production serves
404. No production latency, FPS, INP or battery claim is made.

Before adopting: obtain visual approval, profile the chosen material on actual
Safari/Firefox and lower-end devices, test screen readers/200% zoom/contrast,
measure a controlled production-like test build without changing the public
production guard, then migrate individual visual primitives and the shell in a
separately approved branch. Keep the existing application services, request-bound
authorization, RLS and record forms intact. Do not carry synthetic workflow states
or demo-only actions into real pages. No whole-application redesign is authorized.

## Design-system foundation follow-up

The approved screen now reuses `src/components/design-system/` and has a second local-only view at `/design-lab/components`. See [reuse guide](../design-system/README.md), [complete inventory](../design-system/component-inventory.md), [semantic tokens](../design-system/tokens.md) and [current validation](../design-system/validation.md). This follow-up adds eight reviewed Liqui source families and no runtime dependencies. Original validation above is the initial spike record, not a measurement of the expanded gallery.
