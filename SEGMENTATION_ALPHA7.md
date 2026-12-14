# Consensus-based coronary segmentation — 0.3.0-alpha.7

SCCT 2026 Table 1 (Rajiah et al., DOI https://doi.org/10.1016/j.jcct.2026.08.014 ; society https://scct.org/page/SCIDOC_InterpretationReporting). Labels use the SCCT 18-segment nomenclature; CAG/SYNTAX conventions may differ. Source CCTA curves, composite branch positions, anchor arcs and continuous radius profiles are unchanged. Anatomical definitions are evidence-based; exact atlas boundaries are approximations. Source alpha.6 commit e0de73aeb409b3adf60c6b18d810b9027d1b363d.

| Boundary | Old parent arc % | New parent arc % | Proxy |
|---|---:|---:|---|
| pRCA / mRCA | 24.389 | 32.044 | half of ostium-to-AM* route |
| mRCA / dRCA | 64.088 | same | AM* origin, not measured RV acute margin |
| pLAD / mLAD | 13.237 | 17.764 | S1* teaching proxy, not verified first large septal |
| mLAD / dLAD | 58.408 | 58.882 | halfway from S1* to LAD endpoint (not proven apex) |
| pLCx / dLCx | 27.387 | same | OM1 origin |

RCA midpoint is computed along the model centreline, not a universal fixed percentage. LAD arc percentages exclude LM. Original radii remain at original arc knots; segment divisions do not create new taper anchors. D1/D2 retain source labels; no measured branch caliber ranking. LCx terminal location relative to AV groove remains unverified, and is not relabelled as PLB simply because it is distal. SCCT nomenclature and SYNTAX distal LCx terminology are distinguished.

L-PLB†: original CCTA-labelled curve starts at 91.95% LCx arc, exact parent vertex; nearest sampled point to other vessel polyline distances (model units) R-PLB 19.50, R-PDA 35.14, OM2 20.61, hidden L-PDA 1.47. L-PDA and L-PLB endpoints 2.17 apart. This makes L-PLB plausible as a separate candidate in a right-origin PDA example, not proof of posterior-wall anatomy. LCx groove and LV myocardial surface not independently registered; retain curve and mark † in development. L-PDA remains hidden even when Ramus enabled. No claim of a specific patient or dominance phenotype beyond right-origin PDA. No change to prior offline GLB binary/exporter: historical alpha.5 models do not include this displayed L-PLB. No claim of clinical validation.

Implementation: display specifications now use startArc/endArc instead of vertex index a/b. Interpolated cut points, continuous radius profiles, exact contrast offset and shared ring knots for both new boundaries; source geometry unchanged. SCCT numbers appear only in existing selected-vessel details. No added public comparison tool. Previous alpha.6 overlap audit remains historical (23 segments and old boundaries); this revision changes the display to 24 default segments. Real browser/Safari/WebGL and clinical review pending.
