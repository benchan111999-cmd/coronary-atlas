# Native Anatomical Model — v0.2.5.0-dev

2026-12-14 · Henry HUNG, RN

Native BodyParts3D 4.0 meshes (99%-reduced OBJ archive), from https://github.com/jixiangying/anatomy/tree/main/isa_BP3D_4.0_obj_99 . BodyParts3D, © The Database Center for Life Science. Legacy OBJ header CC BY-SA 2.1 Japan retained; current official archive lists CC BY 4.0: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html . Original atlas MRI plus medical illustration refinements: https://pmc.ncbi.nlm.nih.gov/articles/PMC2686534/ . Not matched patient CCTA or a clinical ground truth.

Separate native model from cohort roadmap. All coronary surfaces and chamber/wall meshes share the exact same rigid axis/translation mapping (X-30,Z-1220,-Y-140); no registration scale, nonrigid correction or per-vessel displacement. Near-duplicate vertices welded on .01 coordinate grid and rounded to .001; wall display clustered at 2.5 units, duplicate and degenerate faces removed. Coronary surfaces use retained triangles. No forced junction fusion. Parent contact measured by minimum vertex distance; connected coverage is within each individual mesh, not entire arterial tree. Approximate centreline: seed near parent surface (or proximal proxy for LM/RCA), mesh-edge geodesic distance bins 1.8 units, centroids; not validated lumen skeleton. Labels D1/D2, S1–3, PS1–2 denote model order; PV1 denotes original first posterior ventricular branch, not asserted PLB. No true proximal major first septal, OM1/OM2, nodal or left-dominant variant in this native subset; no fabricated branches. No contrast fill in native view because mesh continuity not established.

| Vessel | OBJ | Parent | Minimum vertex gap | Triangles | Individual boundary/nonmanifold edges |
|---|---|---|---:|---:|---:|
| LM | FJ2737 | — | — | 204 | 0/0 |
| LAD | FJ2631 | LM | 0.108 | 3032 | 0/0 |
| LCx | FJ2649 | LM | 0.148 | 1380 | 0/0 |
| RCA | FJ2723 | — | — | 4502 | 0/0 |
| PDA | FJ2692 | RCA | 0.084 | 930 | 0/0 |
| D1 | FJ2642 | LAD | 0.178 | 964 | 0/0 |
| D2 | FJ2635 | LAD | 0.227 | 766 | 0/0 |
| Conus | FJ2670 | RCA | 0.266 | 442 | 0/0 |
| RV1 | FJ2671 | RCA | 0.299 | 478 | 0/0 |
| AM | FJ2672 | RCA | 0.201 | 742 | 0/0 |
| PV1 | FJ2714 | RCA | 0.072 | 794 | 0/0 |
| S1 | FJ2734 | LAD | 0.203 | 334 | 0/0 |
| S2 | FJ2733 | LAD | 0.133 | 332 | 0/0 |
| S3 | FJ2732 | LAD | 0.321 | 478 | 0/0 |
| PS1 | FJ2735 | PDA | 0.421 | 328 | 0/0 |
| PS2 | FJ2736 | PDA | 0.285 | 324 | 0/0 |

16 coronary meshes; 16030 triangles; maximum minimum vertex gap 0.421 source coordinate units. Native cardiac structures: LV FJ2422, RV FJ2423, Ao FJ3413, V-wall FJ2428, LA-wall FJ2438, RA-wall FJ2439. Ventricular wall has six nonmanifold edges before preview reduction, so no reliable myocardial containment. Cavity ray parity uses three directions and reports uncertainty if disagree. Only sampled approximate centrelines are checked, not full vessel lumen. Results: [{"id":"S1","samples":9,"cavities":[{"id":"LV","inside":0,"uncertain":0,"tip":false},{"id":"RV","inside":0,"uncertain":0,"tip":false}]},{"id":"S2","samples":11,"cavities":[{"id":"LV","inside":0,"uncertain":0,"tip":false},{"id":"RV","inside":0,"uncertain":0,"tip":false}]},{"id":"S3","samples":12,"cavities":[{"id":"LV","inside":3,"uncertain":0,"tip":true},{"id":"RV","inside":0,"uncertain":0,"tip":false}]},{"id":"PS1","samples":11,"cavities":[{"id":"LV","inside":0,"uncertain":0,"tip":false},{"id":"RV","inside":0,"uncertain":0,"tip":false}]},{"id":"PS2","samples":11,"cavities":[{"id":"LV","inside":0,"uncertain":0,"tip":false},{"id":"RV","inside":0,"uncertain":0,"tip":false}]}].

UI: separate bilingual anatomical.html (default zh-HK, ?lang=en); two independent orthographic views, RCA/LCA/BOTH, vessel selection, angle/zoom, anatomy and centreline toggles, approximate projected length retention, surface WebGL via Three.js r160 with Canvas silhouette fallback. Both existing pages link to native module; native page links back. Mean model files/data unchanged except navigation. Native mode intentionally does not copy p/m/d boundaries, variant switching or contrast filling from mean model. Main unchanged. Browser and clinical verification pending.
