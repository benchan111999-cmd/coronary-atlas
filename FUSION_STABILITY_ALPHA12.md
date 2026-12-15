# Alpha.12 fusion stability regression — 2026-12-15

Pinned model blob 5e4d76c3bbdb9839d13709dee735a8b77d22083c, baseline 30e50a654b04760abbad9e4f20651713a169e351. Source anatomy and Fusion Review 2 unchanged. Main not merged.

## Numerical reconstruction
Fix branch field padding and upper cap to include local smooth-min width .24, avoiding inconsistent tile seams; set field samples with absolute magnitude <.0002 to +.0002 before surface extraction to avoid near-degenerate triangles. These are numerical choices, not anatomical measurements. Retain prior local smooth-min in right/split LCx–OM1; add left LCx–Ramus and LAD–D1 local blending after pair isolation of Euler-0 surfaces (width .24, radial fade 4–6 units). Original .12/.10 shifted tests were 1/9 and 2/9; with floor alone 9/9 and 5/9; padding plus floor 9/9 each at the first shift. Second shift revealed additional local handles; final blend scope is as above.

| Step | Grid origin shift (fractions of step) | Passed |
|---:|---|---:|
| 0.12 | 0, 0, 0 | 9/9 |
| 0.10 | 0, 0, 0 | 9/9 |
| 0.12 | 0.37, 0.23, 0.41 | 9/9 |
| 0.10 | 0.37, 0.23, 0.41 | 9/9 |
| 0.12 | 0.71, 0.53, 0.19 | 9/9 |
| 0.10 | 0.71, 0.53, 0.19 | 9/9 |
| 0.11 | 0.13, 0.67, 0.89 | 6/9 |

54/54 regression tests passed at six tuned/rechecked grid conditions. Additional untouched .11-grid condition passed 6/9; all three RI-enabled LCA surfaces had Euler=0 despite watertightness and no bad edges or degenerate faces. **60/63 overall; arbitrary-resolution generation remains unqualified.** The 146,888 repeated centerline probes were inside the original implicit fields before regularization; this is not direct containment in newly extracted meshes. Max absolute volume difference from prior fixed .12 mesh: 0.1178968%, including resolution effects. Units are model units. No new GLB exports or web integration. Keep fixed Review 2 artifact while device testing is underway; reject failed extra-grid surfaces. Full reproducibility package distributed separately in conversation (Alpha12_Fusion_Stability_Regression.zip).

## Independent anatomical and CAG evidence
The University of Colorado 3D Coronary Imaging Lab / FDA page lists de-identified human coronary vessel models and source angiograms: https://medschool.cuanschutz.edu/cardiology/research/3d-coronary-imaging/fda-collaboration . Human_LCA_Group1 and Human_RCA_Group1 ZIP links inaccessible to current browsing environment; not inspected. Independent original CCTA, true Crux/groove entry, LV epicardium and matched CAG remain open. No claim of clinical validation.

## Release gate
The existing Review 2 SHA256 is 09d445a7ccc02a75142ddf1636aa67e4097b636858711573d52e5f992d0ba442. User currently reviewing Safari/WebGL; do not replace that test artifact. Remaining: fixed-mesh integration and regression, held-out CCTA and epicardial landmarks, matched CAG validation. Main remains unchanged; not merge-ready.
