---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: ["src/components/ProjectCaseStudy.jsx"]
---

# Portfolio home and case studies

Mode: experience. Audience: security hiring managers and engineers deciding whether to make contact.
Success: within one screen they see the role sought and the Velera detection work, then read how work was done.
Constraints: facts only; no heavy animation; dark (default) and light modes; case-study navigation kept.
Revision 2026-11-30 (owner): the shipped direction is a blend with the earlier dark look. DESIGN.md is authoritative where the contract below differs.
Revision 2026-12-22 (owner): asked for a more personal, unique design with AI-design tells removed. A green version was turned down; the owner wants sleek, clean and simple. Neutral black and white in Libre Franklin; projects show their own data. DESIGN.md is authoritative.
Unresolved: factual claims are not changed without the owner.

## Direction contract

THESIS: A conventional candidate page played straight, made specific by real detail of the work. Refuses the split hero with badges, the card grid and skill pills.

OWN-WORLD: Taken from the portrait: cool white ground, near-black shirt ink, steel greys for rules, one deep timber-brown accent. Dark alternate: charcoal with light timber. Schibsted Grotesk at moderate sizes; monospace only for event and technique IDs. Hairline rules, 4px corners, no shadows, no gradients. Themed selection, focus ring, link underlines, tabular dates.

STORY: Who he is and what he seeks; Velera detection work; projects with their findings, in the owner's order of importance; skills; about and education; contact.

FIRST VIEWPORT: Slim name-and-links bar. Left: name about 44px, one line of identity, existing summary, availability, Email and Resume actions. Right: uncropped-feeling portrait. Below, visibly starting at 1440x900 and 375 wide: Experience with the Velera detection line. On phones the portrait is small beside the name.

FORM: The category standard, chosen by the owner over the assigned direction and alternates. Single reading column with section headings in a left rail on wide screens. Signature: the Windows monitor's real event IDs and thresholds set as a readable table in its case study. Motion: only short hover and focus transitions; all content visible by default. seed:0fcd4837cee703f3

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
