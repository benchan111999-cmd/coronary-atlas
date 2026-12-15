# LM trifurcation fusion research checkpoint — alpha.12

Baseline 1750bddcb80a70c9ae45554cf326ef11f75cd63f, model blob 5e4d76c3bbdb9839d13709dee735a8b77d22083c. No centreline, radius, anchor or learner-facing change.

## Local fusion

Three configurations × two grid spacings (0.2 / 0.1 model units) × hard or locally smoothed capsule union (width 0 / 0.24 units). Crop original LM/LAD to LM + 16 arc units, LCx and RI to 16. Artificial caps; not exact Boolean of original web 16-sided tubes. Marching cubes produces a single watertight mesh in all 12 runs. All 311 sampled centreline points per run remain inside; no nonmanifold/boundary edges or degenerate triangles; consistent winding and Euler 2. Removing a sphere around the junction at radius 6, 8 or 10 leaves four occupied connected regions of at least 10 voxels, consistent with one inflow and three outflow directions. This does not measure true ostial areas. Three hard-union 0.1-grid GLBs reloaded successfully.

| Mode | Hard union volume at 0.2 | Hard union at 0.1 | Smooth union at 0.1 | Hard union faces at 0.1 |
|---|---:|---:|---:|---:|
| Right | 380.486 | 381.547 | 381.860 | 153252 |
| Left | 419.809 | 420.871 | 421.397 | 161332 |
| Split | 380.486 | 381.547 | 381.860 | 153252 |

Model units only. Right/split proximal profiles are identical within this crop. Refining grid changes volume ~0.25–0.28%; local smoothing adds ~0.08–0.13% over hard union at 0.1. Full numeric summary in lm-fusion-audit-alpha12.json and cropped geometry in lm-fusion-snapshot-alpha12.json. Research files supplied separately to author as Alpha12_LM_Trifurcation_Fusion_Study.zip; no patient images or prototype meshes uploaded here.

## Independent CCTA and landmarks

ImageCAS-X v3 lists labelled RI (IM, label 8), centreline and dominance data; source CT requires separate acquisition. Zenodo download failed DNS in analysis environment. ASOCA dataset access requires registration or approved alternative access. No new original held-out CT acquired. Case329 was used to develop Model B; not independent. True peri-crux and epicardial landmarks remain open. No new geometry correction.

## Next gate

Local fusion can remove overlapping internal surfaces without changing centreline inputs, but anatomical validity of carina, true branch area, smooth transition to the unchanged distal tubes, segment highlighting and real browser rendering remain unvalidated. Do not replace the web mesh or merge to main yet. Prefer hard union baseline for next engineering comparison, not a clinical recommendation. Confirm against independent matched LM trifurcation before changing RI anatomy.

Sources:
- https://pmc.ncbi.nlm.nih.gov/articles/PMC5786031/
- https://doi.org/10.1038/s41598-023-40257-8
- https://zenodo.org/records/23894668
- https://reshare.ukdataservice.ac.uk/855916/
- https://doi.org/10.1038/s41597-023-02016-2
