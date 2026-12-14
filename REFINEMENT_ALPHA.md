# Anatomically constrained refinement — 0.3.0-alpha.4

## Single learner-facing model
User chose one representative angiography atlas, not multiple model comparison tools. index.html / en.html retain a common CCTA-based right-sided example; native and landmark viewers are retained in repository for QA only, no learner navigation to them. Unvalidated cardiac registration controls are hidden, not represented as accepted anatomy. Ramus can be shown independently; left-dominance composite toggles withheld. No claim of measured prevalence or coverage. Original data, source meshes and historical GLBs unchanged.

## Alpha.2 — main vessel audit / conservative decision
LM, LAD, LCx, RCA, PDA and cohort D1/D2/OM1/OM2/PLB/Ramus retained unchanged. Existing independent native alignment has large residuals; there is no reliable evidence to reshape the cohort trunks. Main junction sample gaps: [{"id":"LCX","parent":"LAD","gap":0},{"id":"D1","parent":"LAD","gap":0},{"id":"D2","parent":"LAD","gap":0},{"id":"OM1","parent":"LCX","gap":0},{"id":"OM2","parent":"LCX","gap":0},{"id":"RAMUS","parent":"LAD","gap":0},{"id":"R-PDA","parent":"RCA","gap":0},{"id":"R-PLB","parent":"RCA","gap":0},{"id":"L-PDA","parent":"LCX","gap":0},{"id":"L-PLB","parent":"LCX","gap":0}]. Main vessel spatial validation remains open; preserving source is not a completed clinical refinement. No absolute-distance fitting or unvalidated surface snapping.

## Alpha.3 — epicardial origin mapping
Keep AM as representative acute margin landmark (same RCA sample 18), Conus/RV1 map within the native ostium-to-AM interval to equivalent target interval. Preserve previous shape length and use a proper minimum rotation to align old/new local parent tangent (±2% arc window). Root exact on existing polyline, using fractional sample anchors. Conus separate ostium variant not modelled. D1/D2/OM/Ramus kept in original CCTA. Other epicardial shape/heart surface verification pending.

## Alpha.4 — septal candidates
S1/S2/S3 use native-to-cohort piecewise LAD map from alpha.1. Source native centreline smoothed once (1:2:1 interior); mapped through local orthonormal frames (LAD tangent ±2% arc, corresponding PDA vector projected perpendicular to tangent). Uniform scale preserves previous composite teaching length, not measured calibre or length. No forced projection angle and no actual septal mask. PS1/PS2 retained (fraction differences ~1 percentage point). All parent junctions exact. S1 follows the donor's obtuse take-off, shows positive inward proxy and posterior displacement but fails local opposite-D2 projection check in all three cranial presets. This is a disclosed development candidate, not a clinically approved representative S1; further correction/independent CAG is required before release. S2/S3 pass the three local checks. Projection signs compare chords relative to local LAD tangent, not actual vessel non-overlap or clinical validity.

| Branch | Before | After | Root shift | Junction gap | Length before/after | Early / chord angle | Cranial opposite-side checks |
|---|---:|---:|---:|---:|---:|---:|---:|
| Conus* | 13.9% | 9.8% | 4.00 | 7.9e-15 | 16.70 / 16.70 | 83.08° / 105.14° | — |
| RV1* | 24.4% | 41.7% | 16.64 | 5.3e-15 | 20.96 / 20.96 | 58.53° / 75.01° | — |
| S1* | 38.0% | 17.8% | 24.79 | 6.8e-15 | 18.71 / 18.71 | 139.30° / 147.75° | 0/3 |
| S2* | 54.4% | 36.9% | 21.79 | 5.0e-15 | 18.60 / 18.60 | 108.97° / 111.59° | 3/3 |
| S3* | 70.0% | 57.7% | 15.31 | 5.7e-15 | 19.05 / 19.05 | 101.63° / 102.30° | 3/3 |

Fractional anchors use segment+t rather than nearest vertex and contrast onset uses exact parent arc length, including LM prefix. Original cohort samples and p/m/d display boundaries preserved (approximate). Radius estimates unchanged; no watertight lumen fusion or new GLB. All clinical claims remain conditional; no actual same-case CCTA or matched angiogram validation. No actual browser/WebGL verification at commit. Source data and geometry in refined-side-branches.json, legacy source in side-branches.json, native prior in native-coronary.json, mapping in landmark-mapping.json. BodyParts3D © DBCLS, legacy CC BY-SA 2.1 Japan retained. Sources: https://pmc.ncbi.nlm.nih.gov/articles/PMC4919754/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12060931/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC10894027/ ; https://doi.org/10.1016/j.jcct.2026.08.014 .

## Release gate
Do not merge main until S1 projection issue, main-vessel registration limitations, independent CAG/CCTA review, consistent lumen/GLB export and mobile browser tests have been resolved or explicitly accepted as educational limitations. alpha.5 remains pending.
