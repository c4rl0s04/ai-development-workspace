# First visual inspection pass — baseline

Fresh Chromium screenshots from the running local dev build, before final-refinement source edits. Sizes 1920/1440×1080 and390/320×844. Synthetic data only; no hosted requests. `geometry.json` contains measured DOM geometry.

Confirmed visually: at1920 the closed board is one horizontal row; inspector opening wraps stages into two rows and changes column width. At1440 the layout already wraps. Mobile repeats project/navigation/context chrome and begins task content well below the fold.

First task top: Projects390422.9px,320455.9px; Kanban390560.9px,320593.9px. These are layout coordinates, not latency metrics. Selected inspector moves board row y315.19 to317.19/481.88 at1920.

Actual browser zoom shortcut experiment (headless Chromium): Meta+Equal×3 and Control+Equal×3 left innerWidth1440,devicePixelRatio1,visualViewport.scale1 unchanged. No real browser zoom validated; resizing or CDP page-scale is not substituted as browser zoom evidence.
