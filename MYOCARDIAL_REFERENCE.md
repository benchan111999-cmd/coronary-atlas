# Myocardial reference and groove fit revision — 0.2.4.1-dev

2026-12-14 · Henry HUNG, RN

BodyParts3D 4.0 ventricular wall FJ2428, left atrial wall FJ2438, right atrial wall FJ2439. Source: https://github.com/jixiangying/anatomy/tree/main/isa_BP3D_4.0_obj_99 . CC BY-SA 2.1 Japan, © The Database Center for Life Science. Source vertices welded at 0.01 grid. Preview clustered at 2.5 model-unit grid; duplicate/degenerate faces removed. Simplified previews not suitable for containment or thickness measurement.

| Mesh | ID | Source vertices/faces | Preview vertices/faces | Source boundary/nonmanifold edges |
|---|---|---:|---:|---:|
| V-wall | FJ2428 | 18683/37394 | 6259/12798 | 0/6 |
| LA-wall | FJ2438 | 3766/7544 | 1896/3869 | 0/0 |
| RA-wall | FJ2439 | 8890/17784 | 2573/5848 | 0/0 |

Donor RCA originally extended beyond PDA origin. Truncated at index 71, nearest donor PDA origin, gap 0.450 prior fitted units. LM proximal proxy centroid of farthest 15% of LM OBJ vertices from donor LAD start, not measured ostium. Refit 16 approximate pairs with incremental similarity transform in prior fitted coordinates; compare both on identical revised correspondences. Withheld fractions are on same curves, not independent clinical data.

{"fitBefore":{"rms":13.27839690585085,"max":23.880056953553332},"fitAfter":{"rms":11.475683481354347,"max":20.308733929748968},"holdBefore":{"rms":14.099926105199058,"max":21.917132018197314},"holdAfter":{"rms":11.799933733276886,"max":17.984383320090448}}

RCA crux proxy improved 9.64→4.93, LM proximal proxy worsened 4.36→5.06, RCA ostium proxy 9.77→11.72 and several LAD points worsened. Not validated registration. No true sinus/root or independent groove segmentation: existing coronary paths serve as proxies. Ventricular wall includes septal myocardium but no separate septal boundary.

Exploratory containment: three ray directions on closed meshes; disagreement or open/nonmanifold returns null. Full welded ventricular wall checked before clustering. Sampled centers only, not lumen or continuous paths. [{"id":"S1","checks":[{"id":"LV","tipInside":false,"samplePointsInside":0,"uncertain":0},{"id":"RV","tipInside":false,"samplePointsInside":0,"uncertain":0},{"id":"V-wall","tipInside":null,"samplePointsInside":0,"uncertain":11}]},{"id":"S2","checks":[{"id":"LV","tipInside":false,"samplePointsInside":0,"uncertain":0},{"id":"RV","tipInside":true,"samplePointsInside":2,"uncertain":0},{"id":"V-wall","tipInside":null,"samplePointsInside":0,"uncertain":12}]},{"id":"PS1","checks":[{"id":"LV","tipInside":false,"samplePointsInside":0,"uncertain":0},{"id":"RV","tipInside":true,"samplePointsInside":7,"uncertain":0},{"id":"V-wall","tipInside":null,"samplePointsInside":0,"uncertain":11}]},{"id":"PS2","checks":[{"id":"LV","tipInside":false,"samplePointsInside":0,"uncertain":0},{"id":"RV","tipInside":false,"samplePointsInside":0,"uncertain":0},{"id":"V-wall","tipInside":null,"samplePointsInside":0,"uncertain":11}]},{"id":"S3","checks":[{"id":"LV","tipInside":false,"samplePointsInside":0,"uncertain":0},{"id":"RV","tipInside":false,"samplePointsInside":0,"uncertain":0},{"id":"V-wall","tipInside":null,"samplePointsInside":0,"uncertain":14}]}]. No branch altered; large cross-atlas error precludes clinical inference.

References: https://pmc.ncbi.nlm.nih.gov/articles/PMC8200569/ ; https://www.aats.org/tsra-primer-coronary-artery-anatomy ; 2026 SCCT https://www.journalofcardiovascularct.com/article/S1934-5925%2826%2900480-6/fulltext .

UI independent wall and groove/ostial proxy toggles; bilateral study enables both. Default coronary view unchanged. Real browser/WebGL and clinical validation pending; main and baseline GLBs unchanged.
