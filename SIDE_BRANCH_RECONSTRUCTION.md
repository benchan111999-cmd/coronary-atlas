# Side branch reconstruction — v0.2.3-dev

2026-12-13. Henry HUNG, RN. Eight functional checks of v0.2.0-dev accepted by user; clinical-limit checkbox remains open. Do not merge main.

## New independent RCA reference
Source: BodyParts3D, © The Database Center for Life Science licensed under CC Attribution-Share Alike 2.1 Japan (https://creativecommons.org/licenses/by-sa/2.1/jp/). Extracted centerlines from GraftViewer by Sam Heuts (https://github.com/samuelheuts/GraftViewer), source index.html blob d1b69c32f920b7cc372da3e58bd931bab8dc8fa7. Upstream license: https://github.com/samuelheuts/GraftViewer/blob/main/LICENSE.md. Reference: Mitsuhashi et al. https://doi.org/10.1093/nar/gkn613.

Selected only raw centerlines RCA (112 points), AM (56), PDA (44), PL (41) from embedded anatomy.centerlines, not generated branch records or processed trees. Preserved all points and radii and source frame (unit=110 mm). Output JSON and visual adaptations are CC BY-SA 2.1 Japan. No GraftViewer application code reused. Upstream centerlines are atlas mesh-derived, not original CCTA patient measurements. No grafting to Yang's unrelated population template.

Nearest RCA sampled point gaps from the source branch start: AM 2.67 mm; PDA 6.93 mm; PL 0.33 mm. These are not lumen separation measurements or proof of disconnection. Gaps are not silently snapped or filled. The optional dashed guide connects the closest sample and branch start; it is not vessel geometry. This is an independent projection reference, not a connected watertight mesh, not a clinically calibrated reconstruction.

The new side-branches.html is self-contained, bilingual and supports independent C-arm angle controls, selected-vessel highlighting, length-retention calculation and shaded Canvas projection (not Three.js/WebGL). Geometry is 3D; display is orthographic 2D projection. JavaScript syntax compiled successfully; actual browser and clinical review pending.

## Remaining evidence
- ImageCAS-X v3, 2026-11-02: https://zenodo.org/records/23894668 (934.1 MB). Its 14 labels do not individually identify septal/AM/conus/nodal branches; "Other" includes D3/D4/OM3/OM4. No geometry imported; review data terms.
- ASOCA: https://doi.org/10.1038/s41597-023-02016-2 — full tree, access request required; no download in this runtime.
- Colorado/FDA: https://medschool.cuanschutz.edu/cardiology/research/3d-coronary-imaging/fda-collaboration — CAD models with source angiograms; archives not retrieved and redistribution terms not confirmed.
- Hampe et al. 2024: https://doi.org/10.1117/1.JMI.11.3.034001 — annotated septal and AM, data not publicly available.
- SCCT 2026 consensus: https://doi.org/10.1016/j.jcct.2026.08.014 — anatomy nomenclature and landmarks, not a 3D coordinate source.
- Upstream GraftViewer synthesized several absent branches including septal perforators; do not reuse these as measured geometry.

Next gate: obtain lawful matched-case source data with individually identified septal/conus/RV/nodal branches. Keep cases separate; require clinical annotation and original imaging review before merging a new connected model. Main and previous v0.2.0-dev HTML remain unchanged.
