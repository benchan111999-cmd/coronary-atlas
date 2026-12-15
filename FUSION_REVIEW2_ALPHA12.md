# Fusion Review 2 — alpha.12 (2026-12-15)

Baseline f481c6cef579e3f182583b78e714a2db515224b8; model blob 5e4d76c3bbdb9839d13709dee735a8b77d22083c. **No geometry changes, no main merge.** User reported Safari/WebGL real-device testing completed for Review 1. Record as user-reported completion, not a newly generated device log. Modified Review 2 requires regression verification.

## Segment ownership
The same nine simplified meshes retain identical encoded vertices, faces and normals. Project face centroids onto continuous centreline edges split at existing segment cuts; evaluate closest-point distance/local radius separately per candidate label. Score differences <0.1 flag possible alternatives. This is our own approximate assignment, not VMTK branch clipping or validated anatomical ground truth. VMTK and published coronary shape studies motivate explicit bifurcation regions: https://vmtk.github.io/documentation/vmtkscripts.html ; https://pmc.ncbi.nlm.nih.gov/articles/PMC4896847/ ; https://pmc.ncbi.nlm.nih.gov/articles/PMC12233030/ .
118/118 expected labels remain, 779/176740 primary assignments change, 4822 faces have multiple candidates, 113 global selection codes. At ambiguous clicks show candidate names instead of selecting one arbitrarily. This count is not an error rate; new and old ambiguity criteria differ.
| Mesh | Changed primary | Multiple candidates |
|---|---:|---:|
| RCA_right | 79 | 349 |
| LCA_right | 54 | 540 |
| LCA_right_RI | 109 | 608 |
| RCA_left | 27 | 231 |
| LCA_left | 83 | 736 |
| LCA_left_RI | 183 | 804 |
| RCA_co | 83 | 350 |
| LCA_co | 51 | 570 |
| LCA_co_RI | 110 | 634 |

## Continuous fill
Connected artificial inlet cap seeds; shortest edge-path distance (Dijkstra), normalized per tree. The new shared vertex scalar interpolates over triangles; Canvas clips polygons at the same threshold, WebGL shader interpolates the varying. 909/909 sampled active vertex subsets one component; no positive-arrival vertex lacks an earlier adjacent vertex. Old active vertex subsets were also connected at sampled thresholds, so no claim of prior isolated islands. Surface arrival is not centerline flow timing, perfusion, pressure or physiological contrast injection. Canvas average-depth sorting remains approximate.

## Review 2 actual test
Chromium 144.0.7559.96 Canvas fallback: 18/18 supply × Ramus × tree combinations, projected picking, ambiguous candidate handler, 35% fill, clip function, 390px no horizontal overflow, no page errors. New shader not executed in hardware WebGL in this environment. User's earlier real-device completion does not establish Review 2 passes.
Downloadable in conversation: Coronary_Atlas_Fused_Review_2.html (6618311 bytes, SHA256 09d445a7ccc02a75142ddf1636aa67e4097b636858711573d52e5f992d0ba442); Alpha12_Fusion_Review2.zip includes original input snapshot, metadata, exact builder and test scripts, and output. No patient images. Assets are not hosted in this repository; online teaching pages unchanged.

## Open gates
New independent original CCTA unavailable; current Library recheck finds Case 329 only, already development data. ImageCAS-X v3 remains relevant (https://zenodo.org/records/23894668). True Crux/groove entry, LV epicardium and matched CAG remain unconfirmed. Full-tree grid sensitivity not addressed by display updates. Online integration, Review 2 real-device regression and feature parity remain open. Not merge-ready.
