# Product UI reference library — 2026-10-20

These are application interface references, not templates to copy. Official app
screenshots were inspected where available; provider guidance is distinguished
from our interpretation. No product assets are imported into the application.

| Reference / evidence | Design problem | Principle to adopt | Do not copy |
|---|---|---|---|
| [Apple HIG Materials](https://developer.apple.com/design/human-interface-guidelines/materials), readable official [documentation data](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/materials.json) | Chrome and text compete across translucent layers | Reserve glass for tools/navigation; regular material or opaque reading layer when backgrounds interfere. Our interpretation: retain olive optics, darken broad background bands and raise dialog density. | Native optics, Apple's assets or universal transparency |
| [Apple HIG Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars), [documentation data](https://developer.apple.com/tutorials/data/design/human-interface-guidelines/sidebars.json) | Navigation consumes limited horizontal/vertical space | Keep a shallow hierarchy and adapt navigation when space is scarce. Our interpretation: two visible mobile destinations, smaller brand/context stack. | A full native macOS window, traffic lights or unnecessary nested navigation |
| [Linear Search](https://linear.app/docs/search), actual screenshot `references/linear-search.png` | Search scope is ambiguous and keyboard users lose context | Name current-view versus broader search; identify result and primary action. Our interpretation: search project fixtures independently of a temporary list filter, Arrow/Enter support, close before focus handoff. | Global search or entities the prototype cannot actually search |
| [Linear Display options](https://linear.app/docs/display-options) | Tools and data columns lack hierarchy | Keep view controls near the view they affect. Our interpretation: one task toolbar with count/filter summary and restrained controls. | Unsupported grouping, sorting or board controls |
| [Raycast Action Panel](https://manual.raycast.com/action-panel), [API UI example](https://developers.raycast.com/api-reference/user-interface/action-panel), actual screenshot `references/raycast-actions.webp` | Available actions are hard to discover or inconsistent | Group real actions, label the primary action, show useful keyboard hints and close contextual UI when an action is acknowledged. Our interpretation: use the existing Menu rather than an information popover for task actions. | Its execution commands or different meanings of keyboard shortcuts |
| [Raycast Keyboard](https://manual.raycast.com/keyboard-shortcuts) | Fast workflows accumulate transition delays | Immediate selection and command feedback; Arrow keys and Enter select a search result. Our web implementation keeps Tab/Escape and accessible button semantics. | Native global hotkeys or assumptions about operating-system access |
| [Mobbin web application library](https://mobbin.com/discover/apps/web) | Find comparable list/inspector/mobile patterns | Use as a targeted collection source, not a visual authority. Next manual collection: Linear web list→issue detail, 1440 and mobile context. | Paid/account-gated flows were not inspected or bypassed; no hidden screenshots claimed |
| [Refero](https://refero.design/) | Compare specific dialog/search/layout solutions | Curate by a named problem; reject samples without an attributable application/state. | Public page yielded no usable flow evidence in current tools; no premium/account content inspected |

Apple documentation data was read; the referenced Apple image could not be
retrieved (403/404 on asset endpoints), so no Apple screenshot inspection is
claimed. Linear and Raycast local images are provider-owned reference evidence,
not licensed production assets. Their logos/complete layouts are not reused.
Mobbin and Refero remain research sources requiring manual access; they are not
used to substantiate current visual findings. No account login was attempted.

## Cross-reference rules

- Hierarchy: next useful action and current task outrank brand decoration.
- Density: reduce repeated explanation and padding before reducing font size.
- Inspectors: maintain project/task context and explicit return focus.
- Overlays: information needs a stable reading layer; glass edges may remain.
- Feedback: action wording and outcome must match; demo provenance is concise.
- Motion: frequent work should not wait for animation; restrained transitions
  explain occasional overlay arrival rather than move the data being read.
