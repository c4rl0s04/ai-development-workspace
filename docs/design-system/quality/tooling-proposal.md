# Design capability proposal — review checkpoint

Date: 2026-10-20. Branch: `spike/m1-liquid-glass-ui`.
This proposal changes no installed skill, package, browser integration or UI.

## Findings

Impeccable is **already installed**, version **4.0.4**, at
`~/.agents/skills/impeccable/SKILL.md`. Its local critique, layout, typography,
interaction, motion and polish workflows are available. Its official
[documentation](https://impeccable.style/docs/) describes refinement and
system-consistency workflows relevant to this project. Installing a second copy
would add no demonstrated capability and risks version/command collisions.
Marketing claims and testimonials do not establish design quality; rendered
comparisons and observed task behavior must determine whether it helps here.

Available complementary skills, verified from local files:

| Skill | Recommended use | Boundary |
|---|---|---|
| Impeccable | Primary critique/refinement process | Keep the approved visual direction; detector success is not visual approval |
| apple-design | Materials, application hierarchy, focus and reduced-motion guidance | Product usability outranks literal native imitation |
| animate | Optional implementation help for a specifically justified interaction | Do not run another general motion director concurrently |
| review-animations | Optional final motion review | Overlaps with Impeccable motion review; select one reviewer per pass |
| vercel:react-best-practices | Engineering verification after TSX changes | Does not substitute for product-design judgment |

Keep inactive for this milestone: minimalist-ui (flat editorial aesthetic conflicts
with the approved glass direction), industrial-brutalist-ui (different visual
language), stitch-design-taste (its perpetual-motion premise conflicts with a
quiet productivity workspace), prototype (alternative-direction exploration is
not requested), and image-generation/brand-kit skills (real component behavior
is the current subject). No uninstall is proposed: selective use is sufficient.
The existing generic animation/audit skills overlap; invoking all of them would
multiply rules and outputs without establishing a single design authority.

## Tool capability inventory

- The local Next dev server answers `/design-lab` with HTTP 200 on port 3100.
- Existing Playwright core **1.58.2**, native Chrome and cached WebKit runner are
  present. They successfully rendered the previous phase; a fresh launch and
  screenshot pass will verify current capability before critique claims.
- Browser computer-use failed in previous sessions. Do not equate that with an
  inability to render through existing Playwright. No new browser installation
  is necessary now.
- Figma tool definitions are exposed. Authentication is **not verified in this
  phase**; no claim of a working Figma connection or license is made. It is
  optional for this code-based refinement and should not block it.
- No dedicated shadcn skill appears in the exposed skill list or checked standard
  local path. No shadcn MCP is exposed in the current tool inventory. The existing
  pinned shadcn CLI, source registry and component provenance are sufficient.
- No changes to MCP, browser profile permissions, skill hooks or account access
  are proposed. Do not introduce Mobbin/Refero account automation or bypass their
  access restrictions.

## Proposed setup

**Install/update/remove nothing.** Use the existing Impeccable as process owner,
Apple guidance as the material/interaction reference, the existing component
system as implementation authority and Playwright as rendered evidence.

Conflict to resolve before implementation: root `DESIGN.md` still describes the
unmigrated light production interface. It must remain authoritative for real
pages. The approved olive lab needs its own scoped design/process brief, not a
silent rewrite of production design instructions. Existing scoped design-system
instructions already protect that boundary.

Impeccable's local critique playbook explicitly requires two isolated assessments
and a Codex permission checkpoint before using sub-agents. Approval of the
proposed existing setup and those two reviewers is the next checkpoint. One
reviewer assesses product craft; the other gathers source/browser/detector
findings without seeing the first review. Detector findings enter synthesis
only after the independent design review is complete.

## Execution after review

1. Record a fresh baseline at 1440/1920 and 390 px, plus inspector, search and
   dialog interactions. Preserve baseline images rather than overwriting them.
2. Study actual UI references from Apple, Linear and Raycast. Use Mobbin/Refero
   public material where accessible; record access limitations. Each reference
   must name a specific problem and an applicable principle, not a mood label.
3. Synthesize independent critique into a small ranked problem list with file,
   screenshot and interaction evidence. Distinguish observation from hypothesis.
4. Define scoped product-design principles and a behavior matrix for hover,
   focus, selection, navigation, loading, inspectors and overlays. Motion must
   explain a relationship or acknowledge input, never merely decorate.
5. Implement one focused refinement of the existing Projects screen. Document
   two visual review passes: baseline/critique, then refined rendering and
   confirmation. Any additional defect correction is recorded explicitly.
6. Run existing checks and browser regressions, retain production 404 guards and
   report remaining accessibility/performance limitations. No production pages,
   auth, persistence, dependencies or cloud configuration are changed.

No UI improvement or after-screenshot is claimed at this checkpoint.

## Review outcome

The user approved the existing setup and two sub-agents. Assessments and the focused implementation are complete; see [quality report](README.md). Nothing was installed, updated or removed.
