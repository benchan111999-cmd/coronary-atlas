# Three-gate anatomy review — alpha.12 (2026-12-15)

Frozen model blob `5e4d76c3bbdb9839d13709dee735a8b77d22083c`; baseline commit `e77db49aa4ab7fd5c6695c35ca5d35e42315e068`. No vessel geometry, profiles, anchors or learner configurations modified. Not merge-ready.

## 1. Independent CCTA
ASOCA offers 20 normal and 20 CAD cases with three-expert consensus lumen annotation, CT, VTP centreline and STL surface (https://doi.org/10.1038/s41597-023-02016-2). New original-volume acquisition unavailable in this environment (DNS/network). ImageCAS-X Case 329 has already influenced Model B and cannot be treated as held out. AVDNet masks alone are predictions, not independent ground truth. No new verified independent patient.

## 2. Peri-crux and LV surface
Reopened Case 329 raw files: five SHA256 matched. Source left branch centreline labels and STACOM LV/RV blood-pool masks, 41 equal-arc positions. Distal half PDA closer to RV in 21/21; distal half PLB closer to LV in 21/21. In Atlas, nearest point-to-triangle unsigned distances to pre-existing fitted BodyParts3D cavities show the same directional pattern (21/21 each), including right and split-supply PLBs. This is a *relative direction* check, not proof of epicardial course. Case 329 LV union is a separate proxy; LV/RV cavities are not perfusion territories. Unmatched reference fit RMS 11.48 units, holdout RMS 11.80; wall has 229 boundary and 391 nonmanifold edges. Do not establish C or G from proxy alone. Preserve Model B and LCx/PDA boundaries.

## 3. Ramus
SCCT: RI arises from LM in a trifurcation; CCTA studies describe near-LAD, middle and near-LCx courses (https://doi.org/10.1186/s12880-023-01009-2; https://pubmed.ncbi.nlm.nih.gov/41175009/). A universal RI angle is not established. Atlas 5-unit chord angles RI–LAD 26.97°, RI–LCx 46.82°, LAD–LCx 70.96°. Actual 16-sided tube triangle audit:
| Pair | Intersecting triangle pairs | Maximum combined arc from junction (model units) |
|---|---:|---:|
| RI / LAD | 92 | 10.685 |
| RI / LCX | 66 | 5.891 |
| RI / LCX-left | 70 | 6.434 |
| RI / LCX-co | 66 | 5.891 |
| RI / D1 | 0 | 0.000 |
Ramus / LAD intersection extends to RI arc 5.504, LAD arc 5.181 from LM; 58 edge/triangle hits beyond combined arc 8 and 20 beyond 10 (not unique crossings). AABB and noncoplanar segment-triangle tests on web triangles; excludes coplanar/containment, uncapped surfaces not fused; no diagnostic threshold. Node reproduction: `node ramus-mesh-audit-alpha12.cjs`. 72 exploratory curve candidates screened; none passed the preselected sphere-clearance + turning-angle engineering criteria. Best improves 8-unit clearance from -0.632 to -0.200, still negative. No unsupported geometry change. Optional Ramus stays labelled under review.

## Merge gates
- Independent original CCTA, matched topology and held-out: blocked.
- Peri-crux C/G and genuine LV epicardial surface: partial, directional consistency only.
- Ramus: actual mesh issue characterized; correction not validated.
- Safari/WebGL real-browser review and matched CAG remain outstanding.

Main unchanged. No original case imaging or meshes republished. See numeric audit JSON for methods and caveats.
