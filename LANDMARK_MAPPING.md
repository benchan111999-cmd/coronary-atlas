# Anatomical landmark mapping — 0.3.0-alpha.1

## Scope
Immutable inputs at bac9661a2de18f33af210dd076474ce34ce701b8: cohort centerlines, eight composite branches, BodyParts3D native coronary and heart meshes. This phase produces an audit and unapproved root candidates, not a refined vessel tree. Mean axes are provisional. Native coordinates are separate. No cross-atlas rigid/nonrigid alignment, no radius or coronary geometry changes. Source blobs recorded in landmark-mapping.json.

References: Yang et al. 2025 https://doi.org/10.1038/s41467-025-64940-8 (population mean coronary centerlines); Mitsuhashi et al. https://pmc.ncbi.nlm.nih.gov/articles/PMC2686534/ (BodyParts3D atlas); SCCT 2026 https://doi.org/10.1016/j.jcct.2026.08.014 (vessel terminology and regional anatomy). No claim that these validate generated candidates.

## Mapping method
Project each approximate branch root onto its parent polyline using minimum Euclidean point-to-segment distance. Arc fraction = cumulative length from parent start divided by parent length. CCTA LAD starts at LM split (original sample 2). Native RCA ends for this comparison at nearest point to the native PDA root (78.5% of full extracted RCA; gap 0.25 native units); source preserved. Source centroid curves are not true lumen skeletons. In particular native Conus centroid root is 3.94 from the parent centerline despite much closer mesh-surface contact. Root estimates and arc fractions can be sensitive to extraction.

LAD transfer is a monotone piecewise linear mapping of normalized arc fractions between 0, D1, D2, and distal endpoint. D1/D2 are provisional branch homologues, not matched patient measurements. RCA/PDA candidate fractions use normalized arc only. These are sensitivity hypotheses; no candidate automatically accepted. Preserve cohort D1/D2, OM, Ramus and variant topology. Do not transfer branch lengths, diameters or orientations until independently validated.

| Branch | Parent | Native root | Current cohort/composite root | Candidate | Root displacement (model units) | Native root-to-parent gap |
|---|---|---:|---:|---:|---:|---:|
| D1 | LAD | 30.8% | 13.2% | fixed | — | 0.83 |
| D2 | LAD | 50.3% | 30.5% | fixed | — | 0.70 |
| S1 | LAD | 35.9% | 38.0% | 17.8% | 24.79 | 1.70 |
| S2 | LAD | 54.9% | 54.4% | 36.9% | 21.79 | 0.73 |
| S3 | LAD | 69.8% | 70.0% | 57.7% | 15.31 | 1.18 |
| Conus | RCA | 8.7% | 13.9% | 8.7% | 5.02 | 3.94 |
| RV1 | RCA | 37.2% | 24.4% | 37.2% | 12.32 | 1.47 |
| AM | RCA | 57.1% | 64.1% | 57.1% | 6.70 | 0.94 |
| PS1 | PDA | 21.8% | 22.9% | 21.8% | 0.44 | 0.57 |
| PS2 | PDA | 38.4% | 37.3% | 38.4% | 0.46 | 0.40 |

S1 native between D1/D2, composite currently after D2; candidate between cohort D1/D2. This is a topology-order discrepancy, not proof all real S1s occur there. Neither this S1 nor the other represented septals are verified first major septal. CCTA proximal LAD labels remain approximate. No candidate is applied.

## Landmark definitions
- LM-origin: endpoint proxy; native [-6.134,39.31,-21.226]; cohort [-7.79,34,-10.93]
- LM-LAD: branch endpoint proxy; native [3.599,36.196,-16.75]; cohort [1.54,37.1,-11.6]
- LM-LCx: branch endpoint proxy; native [4.766,34.843,-19.425]; cohort [1.54,37.1,-11.6]
- RCA-origin: endpoint proxy; native [-23.2,40.846,8.361]; cohort [-19.19,20.84,14.43]
- PDA-junction: nearest parent point; not measured crux; native [-30.2313,-31.0014,-17.1582]; cohort [-23.25,-30.87,-2.06]
- LAD-end: distal endpoint; not apex; native [33.607,-40.065,12.624]; cohort [34.84,-37.84,30.53]
- PDA-end: distal endpoint; not apex; native [35.272,-40.906,10.201]; cohort [14.71,-37.71,10.14]
- LV-inferior-extreme: lowest sampled LV cavity vertex; not proven anatomical apex; native [25.628,-35.93,-9.069]; cohort null
No actual aortic root sinus/ostial segmentation or groove/epicardial surface extraction. LV inferior extreme is not established apex. Distal endpoints need not coincide with apex.

## Vessel-specific future constraints
- LM: LCA ostium → bifurcation. Source endpoints only; true aortic sinus not segmented.
- LAD: Anterior interventricular groove. Native LAD is a groove proxy, not an independently segmented groove.
- LCx: Left atrioventricular groove. Keep CCTA OM1/OM2; native LCx coverage shorter/different.
- RCA: Right atrioventricular groove. Use pre-PDA path for comparison; crux proxy is nearest PDA root.
- PDA: Inferior interventricular groove. Right dominance example only; not actual crux surface.
- D1/D2: LV anterior/anterolateral surface. CCTA bifurcations fixed at this stage; source label correspondence provisional.
- OM1/OM2: LV lateral surface. CCTA retained; no native branch homologues.
- Ramus: LM trifurcation; LV anterolateral surface. Variant only; native absent.
- Conus/RV1/AM: RVOT/RV free wall/acute margin. Candidate roots only; conus can have separate ostium.
- S1/S2/S3: Interventricular myocardium. Candidate root order; no validated septal mask.
- PS1/PS2: Inferior interventricular myocardium. Candidate roots only; not nodal arteries.
- R-PLB/L-PLB/L-PDA: Posterolateral/inferior surface. Separate dominance variants; no validated PV1 equivalence.

## Acceptance gates before geometry edits
1. Establish common anatomical landmark correspondence and validate independently; no assumed identical donor/target hearts.
2. Assess native extraction and branch identity, preserve CCTA main trunks and unmatched branches.
3. Preserve parent junction topology, order, variant separation, smooth tangent and length/curvature within justified limits.
4. Use validated chamber/myocardial geometry for cavity exclusion and septal containment; allow anatomical variants such as myocardial bridging.
5. Review several real CAG projections and independent CCTA, with clinical reviewers. Numerical internal agreement is insufficient.
6. Keep original coordinate data, candidate changes and refined version separate; only accepted edits enter main teaching model.

Viewer landmark.html compares source frames with shared projection settings but independent framing. Not an overlay or clinical C-arm validation. The marker for a proposed root does not move the existing vessel. Source images and meshes not redistributed beyond existing repo. Main unchanged.
