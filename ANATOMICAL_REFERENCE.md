# Anatomical reference layer — v0.2.4.0-dev

Henry HUNG, RN · 2026-12-14

## Scope and source
BodyParts3D 4.0 FJ2422 (LV cavity), FJ2423 (RV cavity), FJ3413 (ascending aorta, not segmented sinus/root), mesh data © The Database Center for Life Science CC BY-SA 2.1 Japan, obtained from https://github.com/jixiangying/anatomy/tree/main/isa_BP3D_4.0_obj_99 . Donor coronary meshes FJ2631 LAD, FJ2692 PDA, FJ2723 RCA, FJ2737 LM. No actual ventricular wall, atrial or septal segmentation incorporated. Source mesh vertices welded at 0.01-unit grid and transformed; faces retained except degenerate triangles. The data file anatomy-reference.json includes transformed meshes, source blob IDs, fit parameters and residuals.

## Registration trial (not validated)
Donor centers extracted via mesh-geodesic centroid bins (~1.8 units), orientation by parent proximity for LAD, highest superior end for RCA/PDA. Provisional (X,Z,-Y) axis mapping. Five normalized arc-length fractions per LAD (from LM split), RCA and R-PDA plus LM mesh centroid proxy are fit with a single proper rotation, isotropic scale and translation, using Horn quaternion similarity fit. These are approximate correspondences, not actual matched anatomical landmarks. No nonrigid deformation or coronary geometry changes.

Scale 0.89554; RMS residual 12.891 and maximum 25.534 model units. **Large mismatch; not a clinically acceptable registration.** LAD, PDA and RCA donor/target length ratios differ materially. Neither ostial alignment nor septal containment can be inferred. A dashed residual mode displays target-to-transformed approximate landmark pairs. The donor is not the same patient as the cohort mean. Cavity geometry is not myocardial epicardium; the LAD–PDA ribbon is a schematic ruled guide between 11 equal arc fractions, not segmented septum.

| Structure | Mesh ID | Vertices | Triangles | Boundary edges | Nonmanifold edges |
|---|---|---:|---:|---:|---:|
| LV | FJ2422 | 863 | 1722 | 0 | 0 |
| RV | FJ2423 | 961 | 1918 | 0 | 0 |
| Ao | FJ3413 | 200 | 396 | 0 | 0 |

Cavity audit (exploratory, not a clinical test): [{"id":"S1","cavities":[{"id":"LV","tipInside":false,"samplePointsInside":0,"tipNearestVertexDistance":11.214450320902937},{"id":"RV","tipInside":true,"samplePointsInside":2,"tipNearestVertexDistance":1.6743338974051745}]},{"id":"S2","cavities":[{"id":"LV","tipInside":false,"samplePointsInside":0,"tipNearestVertexDistance":11.65188521227359},{"id":"RV","tipInside":true,"samplePointsInside":3,"tipNearestVertexDistance":3.386791992431777}]},{"id":"PS1","cavities":[{"id":"LV","tipInside":false,"samplePointsInside":0,"tipNearestVertexDistance":9.170257139251873},{"id":"RV","tipInside":false,"samplePointsInside":0,"tipNearestVertexDistance":4.053899234070822}]},{"id":"PS2","cavities":[{"id":"LV","tipInside":false,"samplePointsInside":0,"tipNearestVertexDistance":3.8275872295742666},{"id":"RV","tipInside":false,"samplePointsInside":0,"tipNearestVertexDistance":6.873005892620783}]},{"id":"S3","cavities":[{"id":"LV","tipInside":false,"samplePointsInside":0,"tipNearestVertexDistance":10.631917136622164},{"id":"RV","tipInside":false,"samplePointsInside":0,"tipNearestVertexDistance":2.079359035856961}]}]. Point-in-mesh parity checked only for meshes with zero boundary/nonmanifold edges, otherwise null. Distances are nearest mesh vertex, not wall thickness or true surface distance. No changes to branches are justified by this test.

UI: reference layers default OFF, separate switches for cavities/Ao, LAD–PDA ribbon, mismatch. Bilateral anatomy study enables cavities/ribbon, all branches, segment mode and RAO10/CRA40 + LAO40/CRA30. WebGL renders translucent surfaces, Canvas projects triangle silhouettes; all overlays remain schematic and rotate with views. Reset restores baseline view and switches off anatomy. Real browser and clinical review pending. Original centerlines and eight branch geometries unchanged, GLBs unchanged, main unchanged.

Clinical anatomy: LAD and PDA run along interventricular grooves, RCA and LCx along AV grooves: https://pmc.ncbi.nlm.nih.gov/articles/PMC11242126/ ; https://academic.oup.com/cardiovascres/article/109/2/204/2196618 . These references support anatomy, not this registration.


## Revision 0.2.4.1-dev
See [MYOCARDIAL_REFERENCE.md](MYOCARDIAL_REFERENCE.md) for revised correspondence, wall meshes, residuals and containment. The report above describes the previous fit.
