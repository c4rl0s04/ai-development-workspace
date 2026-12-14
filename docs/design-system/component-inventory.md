# Component inventory

Snapshot: 2026-10-19. Official catalogs were inspected end-to-end via their public navigation and registry metadata. This is a catalog inventory, not a claim that every uninstalled control has been integrated or visually tested.

Sources: [Base UI](https://base-ui.com/react/overview/quick-start), [Liqui](https://liqui.design/docs/components), [shadcn Base Nova registry](https://ui.shadcn.com/r/styles/base-nova/registry.json), [shadcn catalog](https://ui.shadcn.com/docs/components).

Base UI package 1.9.0 is already present. Adding a source file does not mean a new runtime package was installed. No additional package was installed during this foundation phase.

## Liqui — 38 catalog entries

All registry URLs below were requested read-only. Exact component source is retained locally only for the 12 integrated entries. MIT copyright/license is preserved in `src/components/design-system/ui/LICENSE.liqui`.

| Component | Disposition | Registry acquisition / HTTP |
|---|---|---|
| accordion | Candidate when a real workflow needs it | [registry](https://liqui.design/r/accordion.json) · 200 |
| alert-dialog | Integrated now | [registry](https://liqui.design/r/alert-dialog.json) · 200 |
| autocomplete | Available; compose only on demand | [registry](https://liqui.design/r/autocomplete.json) · 200 |
| avatar | Candidate when a real workflow needs it | [registry](https://liqui.design/r/avatar.json) · 200 |
| button | Integrated now | [registry](https://liqui.design/r/button.json) · 200 |
| checkbox | Integrated now | [registry](https://liqui.design/r/checkbox.json) · 200 |
| checkbox-group | Available; compose only on demand | [registry](https://liqui.design/r/checkbox-group.json) · 200 |
| collapsible | Candidate when a real workflow needs it | [registry](https://liqui.design/r/collapsible.json) · 200 |
| combobox | Candidate when a real workflow needs it | [registry](https://liqui.design/r/combobox.json) · 200 |
| context-menu | Integrated now | [registry](https://liqui.design/r/context-menu.json) · 200 |
| dialog | Integrated now | [registry](https://liqui.design/r/dialog.json) · 200 |
| drawer | Candidate when a real workflow needs it | [registry](https://liqui.design/r/drawer.json) · 200 |
| field | Candidate when a real workflow needs it | [registry](https://liqui.design/r/field.json) · 200 |
| fieldset | Candidate when a real workflow needs it | [registry](https://liqui.design/r/fieldset.json) · 200 |
| form | Candidate when a real workflow needs it | [registry](https://liqui.design/r/form.json) · 200 |
| input | Integrated now | [registry](https://liqui.design/r/input.json) · 200 |
| menu | Integrated now | [registry](https://liqui.design/r/menu.json) · 200 |
| menubar | Available; no current milestone need | [registry](https://liqui.design/r/menubar.json) · 200 |
| meter | Available; no current milestone need | [registry](https://liqui.design/r/meter.json) · 200 |
| navigation-menu | Candidate when a real workflow needs it | [registry](https://liqui.design/r/navigation-menu.json) · 200 |
| number-field | Available; no current milestone need | [registry](https://liqui.design/r/number-field.json) · 200 |
| otp-field | Available; no current milestone need | [registry](https://liqui.design/r/otp-field.json) · 200 |
| popover | Integrated now | [registry](https://liqui.design/r/popover.json) · 200 |
| preview-card | Candidate when a real workflow needs it | [registry](https://liqui.design/r/preview-card.json) · 200 |
| progress | Candidate when a real workflow needs it | [registry](https://liqui.design/r/progress.json) · 200 |
| radio-group | Candidate when a real workflow needs it | [registry](https://liqui.design/r/radio-group.json) · 200 |
| scroll-area | Candidate when a real workflow needs it | [registry](https://liqui.design/r/scroll-area.json) · 200 |
| select | Integrated now | [registry](https://liqui.design/r/select.json) · 200 |
| separator | Available; compose only on demand | [registry](https://liqui.design/r/separator.json) · 200 |
| slider | Available; no current milestone need | [registry](https://liqui.design/r/slider.json) · 200 |
| switch | Use existing Base UI flat Switch; upstream lens engine deliberately deferred | [registry](https://liqui.design/r/switch.json) · 200 |
| tab-bar | Available; compose only on demand | [registry](https://liqui.design/r/tab-bar.json) · 200 |
| tabs | Integrated now | [registry](https://liqui.design/r/tabs.json) · 200 |
| toast | Integrated now | [registry](https://liqui.design/r/toast.json) · 200 |
| toggle | Candidate when a real workflow needs it | [registry](https://liqui.design/r/toggle.json) · 200 |
| toggle-group | Candidate when a real workflow needs it | [registry](https://liqui.design/r/toggle-group.json) · 200 |
| toolbar | Candidate when a real workflow needs it | [registry](https://liqui.design/r/toolbar.json) · 200 |
| tooltip | Integrated now | [registry](https://liqui.design/r/tooltip.json) · 200 |

## Base UI — 37 catalog entries

MIT primitives. Import only specific subpaths. Base UI is behavior, not a competing theme.

| Primitive | Use / availability | Import |
|---|---|---|
| accordion | Candidate when a real workflow needs it | `@base-ui/react/accordion` |
| alert-dialog | Integrated through Liqui source | `@base-ui/react/alert-dialog` |
| autocomplete | Available; compose only on demand | `@base-ui/react/autocomplete` |
| avatar | Candidate when a real workflow needs it | `@base-ui/react/avatar` |
| button | Integrated through Liqui source | `@base-ui/react/button` |
| checkbox | Integrated through Liqui source | `@base-ui/react/checkbox` |
| checkbox-group | Available; compose only on demand | `@base-ui/react/checkbox-group` |
| collapsible | Candidate when a real workflow needs it | `@base-ui/react/collapsible` |
| combobox | Candidate when a real workflow needs it | `@base-ui/react/combobox` |
| context-menu | Integrated through Liqui source | `@base-ui/react/context-menu` |
| dialog | Integrated through Liqui source | `@base-ui/react/dialog` |
| drawer | Candidate when a real workflow needs it | `@base-ui/react/drawer` |
| field | Candidate when a real workflow needs it | `@base-ui/react/field` |
| fieldset | Candidate when a real workflow needs it | `@base-ui/react/fieldset` |
| form | Candidate when a real workflow needs it | `@base-ui/react/form` |
| input | Integrated through Liqui source | `@base-ui/react/input` |
| menu | Integrated through Liqui source | `@base-ui/react/menu` |
| menubar | Available; no current milestone need | `@base-ui/react/menubar` |
| meter | Available; no current milestone need | `@base-ui/react/meter` |
| navigation-menu | Candidate when a real workflow needs it | `@base-ui/react/navigation-menu` |
| number-field | Available; no current milestone need | `@base-ui/react/number-field` |
| otp-field | Available; no current milestone need | `@base-ui/react/otp-field` |
| popover | Integrated through Liqui source | `@base-ui/react/popover` |
| preview-card | Candidate when a real workflow needs it | `@base-ui/react/preview-card` |
| progress | Candidate when a real workflow needs it | `@base-ui/react/progress` |
| radio-group | Candidate when a real workflow needs it | `@base-ui/react/radio-group` |
| scroll-area | Candidate when a real workflow needs it | `@base-ui/react/scroll-area` |
| select | Integrated through Liqui source | `@base-ui/react/select` |
| separator | Integrated directly with semantic-token styling | `@base-ui/react/separator` |
| slider | Available; no current milestone need | `@base-ui/react/slider` |
| switch | Integrated directly with semantic-token styling | `@base-ui/react/switch` |
| tabs | Integrated through Liqui source | `@base-ui/react/tabs` |
| toast | Integrated through Liqui source | `@base-ui/react/toast` |
| toggle | Candidate when a real workflow needs it | `@base-ui/react/toggle` |
| toggle-group | Candidate when a real workflow needs it | `@base-ui/react/toggle-group` |
| toolbar | Candidate when a real workflow needs it | `@base-ui/react/toolbar` |
| tooltip | Integrated through Liqui source | `@base-ui/react/tooltip` |

## shadcn Base UI-compatible source catalog — 65 UI entries

Catalog items are not all native Base UI widgets: data table/chart/date/calendar/command/resizable patterns can add independent dependencies. Their presence here is not approval to add those packages. Use the Base Nova registry, inspect its metadata and dry-run first. Existing Liqui controls take precedence; do not install an equivalent second button/dialog/menu/select.

| Component | Decision | Base-compatible source |
|---|---|---|
| accordion | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/accordion.json) |
| alert | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/alert.json) |
| alert-dialog | Covered by existing Liqui component; do not duplicate | [registry](https://ui.shadcn.com/r/styles/base-nova/alert-dialog.json) |
| aspect-ratio | Available; compose only on demand | [registry](https://ui.shadcn.com/r/styles/base-nova/aspect-ratio.json) |
| avatar | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/avatar.json) |
| badge | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/badge.json) |
| breadcrumb | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/breadcrumb.json) |
| button | Covered by existing Liqui component; do not duplicate | [registry](https://ui.shadcn.com/r/styles/base-nova/button.json) |
| button-group | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/button-group.json) |
| calendar | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/calendar.json) |
| card | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/card.json) |
| carousel | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/carousel.json) |
| chart | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/chart.json) |
| checkbox | Covered by existing Liqui component; do not duplicate | [registry](https://ui.shadcn.com/r/styles/base-nova/checkbox.json) |
| collapsible | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/collapsible.json) |
| combobox | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/combobox.json) |
| command | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/command.json) |
| context-menu | Covered by existing Liqui component; do not duplicate | [registry](https://ui.shadcn.com/r/styles/base-nova/context-menu.json) |
| dialog | Covered by existing Liqui component; do not duplicate | [registry](https://ui.shadcn.com/r/styles/base-nova/dialog.json) |
| drawer | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/drawer.json) |
| dropdown-menu | Covered by Liqui Menu | [registry](https://ui.shadcn.com/r/styles/base-nova/dropdown-menu.json) |
| empty | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/empty.json) |
| field | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/field.json) |
| form | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/form.json) |
| hover-card | Available; compose only on demand | [registry](https://ui.shadcn.com/r/styles/base-nova/hover-card.json) |
| input | Covered by existing Liqui component; do not duplicate | [registry](https://ui.shadcn.com/r/styles/base-nova/input.json) |
| input-group | Available; compose only on demand | [registry](https://ui.shadcn.com/r/styles/base-nova/input-group.json) |
| input-otp | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/input-otp.json) |
| item | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/item.json) |
| label | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/label.json) |
| menubar | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/menubar.json) |
| navigation-menu | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/navigation-menu.json) |
| pagination | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/pagination.json) |
| popover | Covered by existing Liqui component; do not duplicate | [registry](https://ui.shadcn.com/r/styles/base-nova/popover.json) |
| progress | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/progress.json) |
| radio-group | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/radio-group.json) |
| resizable | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/resizable.json) |
| scroll-area | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/scroll-area.json) |
| select | Covered by existing Liqui component; do not duplicate | [registry](https://ui.shadcn.com/r/styles/base-nova/select.json) |
| separator | Covered directly by Base UI | [registry](https://ui.shadcn.com/r/styles/base-nova/separator.json) |
| sheet | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/sheet.json) |
| sidebar | Available; compose only on demand | [registry](https://ui.shadcn.com/r/styles/base-nova/sidebar.json) |
| skeleton | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/skeleton.json) |
| slider | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/slider.json) |
| sonner | Covered by Base UI/Liqui Toast; do not add Sonner | [registry](https://ui.shadcn.com/r/styles/base-nova/sonner.json) |
| spinner | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/spinner.json) |
| switch | Covered directly by Base UI | [registry](https://ui.shadcn.com/r/styles/base-nova/switch.json) |
| table | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/table.json) |
| tabs | Covered by existing Liqui component; do not duplicate | [registry](https://ui.shadcn.com/r/styles/base-nova/tabs.json) |
| textarea | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/textarea.json) |
| toast | Covered by existing Liqui component; do not duplicate | [registry](https://ui.shadcn.com/r/styles/base-nova/toast.json) |
| toggle | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/toggle.json) |
| toggle-group | Candidate when a real workflow needs it | [registry](https://ui.shadcn.com/r/styles/base-nova/toggle-group.json) |
| tooltip | Covered by existing Liqui component; do not duplicate | [registry](https://ui.shadcn.com/r/styles/base-nova/tooltip.json) |
| kbd | Covered by semantic HTML/token compositions where needed; no parallel component needed | [registry](https://ui.shadcn.com/r/styles/base-nova/kbd.json) |
| native-select | Available; compose only on demand | [registry](https://ui.shadcn.com/r/styles/base-nova/native-select.json) |
| direction | Available; compose only on demand | [registry](https://ui.shadcn.com/r/styles/base-nova/direction.json) |
| attachment | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/attachment.json) |
| bubble | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/bubble.json) |
| message-scroller | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/message-scroller.json) |
| questionnaire | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/questionnaire.json) |
| marker | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/marker.json) |
| trace | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/trace.json) |
| code-block | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/code-block.json) |
| message | Available; no current milestone need | [registry](https://ui.shadcn.com/r/styles/base-nova/message.json) |

## Installed-source attribution and adaptations

Liqui registry source files: button, select, dialog, popover, checkbox, input, tabs, menu, context-menu, tooltip, toast, alert-dialog. Original acquisition paths are listed above. The first four were moved from the approved lab without changing their behavior; the additional eight reuse the existing dependencies. Local adaptations are import aliases, scoped portal theme classes/data attributes, formatting and a documented label lint suppression for Base UI's actual input. No global root-token injection and no lens/spring engine were adopted.

Application-owned primitives: IconButton, Textarea, Badge (CVA tone variants), Alert, Skeleton, EmptyState, CompactCard, Breadcrumbs and SidebarItem. These are semantic HTML, not replacement interaction engines. Switch and Separator compose the existing Base UI package. Table uses semantic table markup and a shared style recipe. No new table/query/animation/toast framework is installed.

## Guide-only Base-compatible compositions

The official Base UI documentation navigation additionally lists [Data Table](https://ui.shadcn.com/docs/components/base/data-table), [Date Picker](https://ui.shadcn.com/docs/components/base/date-picker) and [Typography](https://ui.shadcn.com/docs/components/base/typography). These are composition/usage guides rather than additional Base Nova UI registry entries in the snapshot. Data Table/Date Picker are deferred until a real need justifies their dependencies; typography is covered by the token contract. Base Nova also contains internal `sonner` and `form` sources not separately promoted by the current navigation; neither is installed. Catalog navigation has 38 Liqui links even though its introductory prose still says 37; the table records actual entries and successful registry responses.

### Upstream behavior note

Base UI 1.9 Tooltip is documented as a visual hint, not an automatic accessible
name/description. Browser tests check its rendered hint rather than inventing an
ARIA role the library deliberately does not supply. Keep accessible trigger
names and essential help visible. This differs from Dialog/AlertDialog/Menu,
whose actual roles and focus behavior are tested.
