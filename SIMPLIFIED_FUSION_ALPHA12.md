# Fused surface simplification and offline review — alpha.12

Baseline f0229db3bc6e64cf445ae892ea67ff086dd04042; source model blob 5e4d76c3bbdb9839d13709dee735a8b77d22083c. Existing learner-facing HTML and source geometry unchanged. **Not merge-ready.**

## Numerical experiment
Nine prior unshifted 0.12-grid fused meshes verified against SHA256. First DecimatePro pilot (preserve topology on, splitting off, absolute error .035, accumulated error, requested reduction .97) failed: RCA_left 11234 faces, not watertight, Euler 11, 9 bad edges, 379/380 centreline samples inside, -3.858% volume. Rejected.
Second method: vtkQuadricDecimation, target reduction .95 and VolumePreservationOn. Validate actual topology and sampled geometry after decimation rather than infer preservation from algorithm name. All nine pass the exploratory criteria in JSON, including reload. VTK docs: https://vtk.org/doc/nightly/html/classvtkDecimatePro.html and https://vtk.org/doc/nightly/html/classvtkQuadricDecimation.html .
| Mesh | Source faces | Simplified faces | Simplified GLB bytes | Volume delta % |
|---|---:|---:|---:|---:|
| RCA_right | 307264 | 15362 | 308272 | -0.249 |
| LCA_right | 397348 | 19866 | 398348 | -0.282 |
| LCA_right_RI | 421758 | 21086 | 422748 | -0.290 |
| RCA_left | 177132 | 8856 | 178152 | -0.350 |
| LCA_left | 531556 | 26576 | 532552 | -0.275 |
| LCA_left_RI | 555820 | 27790 | 556832 | -0.281 |
| RCA_co | 273196 | 13658 | 274192 | -0.236 |
| LCA_co | 423276 | 21162 | 424272 | -0.294 |
| LCA_co_RI | 447686 | 22384 | 448712 | -0.301 |
Total 3,535,036 -> 176,740 triangles; GLB 70,710,120 -> 3,544,080 bytes. 7,053/7,053 centreline samples inside (arc step <=.5 units); 4,000 deterministic area-weighted surface samples per direction per mesh. Maximum sampled two-way surface deviation .035151; largest per-mesh direction P95 .010078 model units. Maximum absolute volume delta .3502%. Worst S3 tip nearest-surface depth ratio .77284 (source .09202, reduced .07111 units). Not a direct diameter measurement, exact Hausdorff bound, proof against self-intersections or clinical threshold. Underlying full-tree grid sensitivity remains open.

## Standalone research viewer
Actual simplified triangle geometry embedded into standalone HTML distributed separately: Coronary_Atlas_Fused_Review.html, plus Alpha12_Simplified_Fusion_Review.zip with nine GLBs, raw audit, scripts, HTML/data and screenshots. Dual independent projection, three supply modes, Ramus, RCA/LCA/BOTH, list/face selection and contrast progress. Face ownership approximate nearest 12 sampled centreline points normalized by local radius; segment cut positions preserved. 118/118 expected labels present across nine separate surfaces; 3,388/176,740 faces meet a limited near-tie proxy (<.1 difference among different labels in 12 nearest samples), not a measured error rate. Face travel by assigned centroid sample and normalized independently per artery tree, not flow simulation. Canvas fallback depth sorts average triangle depths, may misorder overlaps.

Chromium 144 headless actual Canvas fallback: 18/18 supply × Ramus × tree combinations, list selection, 35% contrast and projected-triangle selection functions passed; 390px no horizontal overflow, no page errors. Browser file navigation blocked; tested generated HTML via set_content. WebGL unavailable in this environment, not verified in Safari or on hardware. No public online fused viewer/GLB uploaded. Existing web page unchanged. Review standalone artifact on actual device before integration.

## Gate
Engineering reduction/preview complete for fixed candidate; original extraction stability, face ownership and contrast continuity at forks, real Safari/WebGL, independent held-out CCTA, true peri-crux/LV epicardial landmarks and clinical CAG validation remain outstanding. Do not merge main or change source anatomical geometry on this evidence.
