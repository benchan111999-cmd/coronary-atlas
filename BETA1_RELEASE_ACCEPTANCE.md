# Beta.1 release acceptance

## v0.3.0-beta.1 — 2026-12-15 | Clinical Education Edition
- Approved RC Rev.1 at 2f519b670abd25e01c45a51fe11738adb9767cf8 for supervised CCL coronary anatomy and projection education.
- Author-reported iPhone Safari acceptance: 7/8 checks passed (dominance, Ramus and vessel scope, four rendering modes, dual projections and synchronized selection, continuous fill and animation, reset, specialist teaching content). Individual LM/LAD/LCx/Ramus touch selection passed. Precise multi-candidate junction touch not confirmed due to zoom/touch limitations; explicitly accepted as a non-blocking known limitation.
- Preserve source model blob `5e4d76c3bbdb9839d13709dee735a8b77d22083c` and byte-identical assembled fusion data SHA-256 `3c97841998af41b8370e4f6f59a1c59aeb0c5a6535d3ed6317caf51613d59fba`, nine fixed meshes, all 18 transport chunks and renderer unchanged.
- Mobile fused Canvas fallback performance remains incompletely verified; improve touch tolerance, pinch zoom/pan and fallback performance in a later version. Independent CCTA, peri-crux, LCx curvature and calibrated CAG remain separate research. Not a diagnostic, patient-specific view-selection, measurement or PCI planning tool.
- Version display and release documentation only; no executable code or anatomical changes from approved preview.

## Approval
2026-12-15: author explicitly approved promotion from preview to develop and main, accepting the mobile bifurcation touch limitation. Safari findings are author-reported, not independently replayed in this session. Desktop multi-candidate picking was reported by Bean; no claim of independent clinician signoff or full mobile Canvas performance verification. The production URL is https://benchan111999-cmd.github.io/coronary-atlas/ . The preview branch is retained for rollback/reference. Prior main: `6a67e1bcbf32a04d495861e9f60cd8077441ccb5`.
