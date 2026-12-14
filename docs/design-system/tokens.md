# Semantic token and material contract

Canonical implementation: `src/components/design-system/theme/tokens.css`.
Tokens are scoped to `.workspace-theme`, including overlay portal roots. They do
not change the current production palette. The current graphite direction is documented in `graphite-workflow.md`;
changing the small role palette retunes future components.

| Family | Tokens / default | Purpose |
|---|---|---|
| Background | `--ws-background: #13161c` | Dark environment |
| Reading surfaces | `--ws-surface: #20242c`, raised `#2a303a`, muted `#191e26` | Solid data hierarchy |
| Text | `--ws-text: #edf0f5`, secondary `#c7cfdb`, muted `#a7b2c3` | Neutral cool hierarchy |
| Borders | `--ws-border: #cfddf226`, control `#bdcce175` | Quiet separators, identifiable controls |
| Interaction | selected `#b9cfee1c`, hover `#dce7f810`, focus `#b7d2ff` | Selection, hover and visible focus |
| Semantic feedback | success `#b4d399`, warning `#e1ce99`, danger `#f4b7aa`, info `#bdcdeb` | Labels always accompany colour |
| Task status | `--ws-status-{backlog,specification,pending-review,ready,in-progress,review,done}` | Seven presentation labels; no workflow logic |
| Typography | small `.75rem`, body `.875rem`, title `1.5rem`, leading `1.5` | Platform sans; mono only for identifiers/code if needed |
| Spacing | `--ws-space-{1,2,3,4,6,8}` = `.25,.5,.75,1,1.5,2rem` | Component rhythm |
| Radii | control `.625rem`, panel `1.125rem`, chrome `1.625rem` | Geometry according to role |
| Elevation | `--ws-shadow-panel`, `--ws-shadow-floating`, `--lq-shadow` | Reading surface / inspector / floating lens |
| Motion | fast `120ms`, normal `180ms`, ease `cubic-bezier(.23,1,.32,1)` | Short feedback, no decorative loop |

The inherited `--lab-*` tokens alias semantic roles for approved composition CSS.
Upstream controls intentionally retain their per-component geometry and Tailwind
recipes; not every upstream pixel is replaced by a global spacing variable.
Do not force controls of different optical size into a single radius/blur.

## Glass

`--lq-*` are Liqui's semantic material tokens: text/text-dim, tint/tint-deep,
rim-hi/rim-lo, shadow, highlight, control/control-rim, accent, danger/danger-text,
scrim. The palette is defined once in the shared stylesheet. Current tint is
`rgb(78 89 107 / 52%)` to `rgb(21 26 35 / 76%)`, with a 34% cool specular edge and
9% secondary rim. These are material ingredients, not guaranteed final opacity:
the Liqui kernel combines them with optical density.

Geometry and optical intensity are JS props rather than pretend CSS tokens.
`MaterialProvider` centrally sets density `.48`, specular `.35`, dispersion `0`.
The existing upstream components retain size-specific radius, bezel and
refraction; the large sidebar chooses frost rather than an expensive full-height
lens. Do not animate displacement or resize a large lens continuously.

- **auto:** Chromium optical SVG displacement plus backdrop blur; upstream
  Safari/Firefox choose frosted material. This is a web approximation, not native
  Apple optical rendering.
- **frost:** no displacement map layer; blur/tint retains depth at lower complexity.
- **clear / opaque fallback:** no blur/displacement; shared CSS makes tint opaque.
  The readable layer is preserved. `useMaterialPreference` forces this mode under
  high contrast/reduced transparency and never lets a manual selection override
  an active accessibility preference.

Reduced motion removes upstream transitions/entrance animations; skeletons stay
static. `prefers-contrast: more` and reduced transparency hide optical layers and
force opaque surfaces. CSS rules also cover portals outside the page wrapper.
Forced-colours and screen-reader behavior still need dedicated human checks.

## Configuration boundaries

For this phase, edit the role palette in the shared token file to explore colour
without restyling every component. The showcase toggles the material mode live.
Multiple independently coloured workspace roots and portal palettes in the same
document are not implemented; do not advertise arbitrary per-instance theming.
Browser contrast/paint must be rechecked after palette or material changes.

Geometry from the original prototype is retained where necessary. Shared
components consume the semantic type/surface/status variants; remaining approved
`lab-*` layout rules are composition-specific rather than a second design system.
