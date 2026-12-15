# Full-tree junction fusion — alpha.12 research checkpoint

Baseline commit 1b189e7020b05130de546ac8103c6b540ffff362; source model blob 5e4d76c3bbdb9839d13709dee735a8b77d22083c. No source geometry, profiles, anchors or teaching HTML changed. **Not merge-ready.**

## Method
Fetched the current model and transferred the 35 active/optional curves with coordinates rounded to 1e-6 model units. Verified point counts, original profile lengths (max absolute difference 5.88e-7 units) and anchor alignment. Reconstructed the complete RCA and LCA separately for each supply pattern, with or without RI on the LCA. Hard union of sampled tapered capsules; tiled 32-cell grids; Lewiner marching cubes and shared grid-edge vertex IDs. Artificial end caps; not a Boolean of the browser's exact uncapped 16-sided tubes. The mesh extraction follows established isosurface methods (Lewiner et al. 2003) but does not validate anatomical accuracy. Patient-specific reconstruction literature: https://pmc.ncbi.nlm.nih.gov/articles/PMC4975682/ and https://doi.org/10.1038/s41598-019-45342-5 .

## Unexpected LCx/OM1 handle
Hard union at 0.12 model-unit grid: 5/9 trees passed; right and split LCA with or without RI were watertight but Euler=0 (one topological handle in a single connected closed orientable surface). Pair isolation: LCX+OM1 Euler=0; seven other tested parent-child pairs Euler=2. The finding implicates this junction under the tested implicit reconstruction, not a proven abnormal patient artery. Applying local smooth minimum width 0.24, fading between radius 4 and 6 units, only at right/split LCx–OM1 restored Euler=2 without changing input curves or radius profiles. Volume increases for affected full LCA models ~0.014–0.0154%; other trees unchanged at the tested grid.

| Mesh | Triangles | Volume (model units cubed) | Centreline sample inside | GLB reload |
|---|---:|---:|---:|---|
| RCA_right | 307264 | 824.224 | 1753/1753 | watertight, Euler 2 |
| LCA_right | 397348 | 985.286 | 2316/2316 | watertight, Euler 2 |
| LCA_right_RI | 421758 | 1029.391 | 2531/2531 | watertight, Euler 2 |
| RCA_left | 177132 | 423.515 | 1180/1180 | watertight, Euler 2 |
| LCA_left | 531556 | 1360.092 | 3111/3111 | watertight, Euler 2 |
| LCA_left_RI | 555820 | 1403.874 | 3326/3326 | watertight, Euler 2 |
| RCA_co | 273196 | 769.053 | 1484/1484 | watertight, Euler 2 |
| LCA_co | 423276 | 1032.077 | 2534/2534 | watertight, Euler 2 |
| LCA_co_RI | 447686 | 1076.182 | 2749/2749 | watertight, Euler 2 |

## Sensitivity
| Test | Passed |
|---|---:|
| Hard union, unshifted .12 | 5/9 |
| Hard union, unshifted .10 | 2/9 |
| Targeted blend, unshifted .12 | 9/9 |
| Shifted .12, blend all three LCx–OM1 junctions | 6/9 |
| Shifted .10, blend all three LCx–OM1 junctions | 7/9 |

The last two tests also change the blend scope on the left, so not a pure grid shift comparison. Near-degenerate faces or bad edges remained in some refinement tests. All 20,984 centreline samples in the nine candidate mesh tests were inside the sampled field, no sampled overlap between non-adjacent branch pairs or between the RCA and LCA in any of six bilateral configurations. Sampled voxel tests cannot rule out subvoxel contacts or verify true ostial geometry. All 9 candidate GLBs reloaded as watertight Euler-2 meshes. Total GLB size 70,710,120 bytes; no GLB files or patient images republished to GitHub. Exact detailed tests, source snapshot, runnable scripts and research GLBs supplied in the downloadable study package.

## Decision
A complete fused-surface research candidate exists at .12, but do not replace the current learner website until mesh robustness, attribution of segments/picking and contrast timing, size/performance and real Safari/WebGL are resolved. Independent held-out CCTA, genuine peri-crux and LV epicardial course, and clinical CAG review remain blocked or incomplete. Main unchanged. No claim of clinical or population validation.
