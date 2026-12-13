# v0.2.3-dev — Side branch integration

Henry HUNG, RN · 2026-12-14

## Integrated branch

AM* (acute marginal) is an opt-in composite in the same RCA/LCA/BOTH renderer, not a separate illustration. The original cohort coordinates are unchanged. The source curve is BodyParts3D-derived and comes from the GraftViewer embedded centerlines.AM entry (source blob d1b69c32f920b7cc372da3e58bd931bab8dc8fa7). Source documentation explicitly identifies AM as atlas mesh-derived, whereas its septal perforators and several other branches are synthesized. Those synthesized branches were NOT imported.

BodyParts3D, © The Database Center for Life Science, licensed under [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/), via [GraftViewer, Sam Heuts](https://github.com/samuelheuts/GraftViewer). [Source attribution and license](https://github.com/samuelheuts/GraftViewer/blob/main/LICENSE.md). [BodyParts3D paper](https://doi.org/10.1093/nar/gkn613). The donor geometry and our adapted geometry, including the AM records embedded in the HTML, retain that license. This notice does not relicense unrelated source data or application code.

## Placement and limitations

56 donor centerline points are placed using the approximate acute-margin landmark (existing RCA index 18), LAD tip direction and local RCA tangent. The donor AM origin is 2.67 mm from the nearest sampled donor RCA centerline; the transformed origin is anchored exactly to the target point. Uniform scale relative to donor millimeters: 0.8928. Donor length 91.47 mm; transformed length 81.67 atlas units. Local take-off angle (sampled definition) changes from 109.8 to 80.9 degrees. Therefore this is NOT anatomical registration or a measured branch origin. Vessel radii are illustrative, no surface/heart registration or lumen union has been performed. Geometry is optional and marked AM*. The original GLB files remain baseline models; HTML generates the extra tube at runtime.

## Next branches

| Branch | Candidate parent (anatomical variant dependent) | Status |
|---|---|---|
| Conus | RCA or separate right aortic ostium | Measured source not obtained |
| RV | RCA | Measured source not obtained |
| SAN-R | RCA | Measured source not obtained |
| AVN-R | distal RCA or R-PLB | Measured source not obtained |
| S1/S2 | LAD | Measured source not obtained |
| D3 | LAD | Measured source not obtained |
| OM3 | LCX | Measured source not obtained |
| SAN-L | LCX | Measured source not obtained |
| AVN-L | distal LCX or L-PLB | Measured source not obtained |

References: [SCCT 2026 coronary anatomy consensus](https://www.journalofcardiovascularct.com/article/S1934-5925%2826%2900480-6/fulltext), [AATS coronary anatomy](https://www.aats.org/tsra-primer-coronary-artery-anatomy), [ASOCA](https://doi.org/10.1038/s41597-023-02016-2), [ImageCAS-X](https://kitbransby.github.io/ImageCAS-X/), [Graph neural network coronary extraction and labeling, 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11095121/). ImageCAS-X labels do not separately identify septal, conus, acute marginal or nodal branches; ASOCA requires data access and branch identification. The 2024 graph paper explicitly labels septal and acute marginal, but no usable labeled sample was acquired. No fabricated LCA curve is included.

## Integration contract

side-branches.json records parent ID, artery side, existing parent anchor index, 3D points, radius estimate, provenance, and registration inputs. The embedded manifest in both language pages uses these same points; future verified branches can be inserted using the same contract for RCA or LCA. A source entry must be independently licensed and an origin/destination verified. The user interface filters by arterial side; branch coordinates participate in both projections, selection, geometry, and parent-dependent contrast filling. Numerical continuity is not clinical validation. No merge to main until user review.

## Testing

Both HTML files passed syntax compilation and 12 mocked DOM/Canvas checks covering branch visibility, junction continuity, filling, synchronized metrics, LCA isolation, BOTH, selection and reset. Actual browser/WebGL visual acceptance and clinical review are outstanding. User reported 8/9 prior v0.2.0 checks complete; clinical acceptance remains outstanding.


## v0.2.3.1-dev — Conus, anterior RV and LAD septal reconstruction (2026-12-14)

Four new curves are integrated in the existing optional side-branch layer, in addition to AM*. Source is the actual BodyParts3D 4.0 OBJ geometry (not the 4.3 Git LFS pointer), mirrored at https://github.com/jixiangying/anatomy/tree/main/isa_BP3D_4.0_obj_99 . Each OBJ contains the original CC BY-SA 2.1 Japan attribution. BodyParts3D is an anatomical reference constructed from MRI plus atlas/medical illustration refinements (https://doi.org/10.1093/nar/gkn613), not patient-specific CCTA. Modified branch geometry and embedded records retain CC BY-SA 2.1 Japan; no claim of clinical measurement.

| Label | Donor OBJ | Donor parent OBJ | Target parent / sample | Donor root gap (source mm) | Uniform scale | Points |
|---|---|---|---|---:|---:|---:|
| Conus* | FJ2670 | FJ2723 | RCA / 4 | 0.46 | 0.539 | 18 |
| RV1* | FJ2671 | FJ2723 | RCA / 7 | 1.28 | 0.539 | 23 |
| S1* | FJ2734 | FJ2631 | LAD / 13 | 0.76 | 1.024 | 11 |
| S2* | FJ2733 | FJ2631 | LAD / 17 | 1.50 | 1.024 | 12 |

Method: weld vertices on 0.01-unit grid, extract approximate centerline by centroid bins of two-ended mesh-edge geodesic distances (bin spacing ~1.8 units). Each accepted branch has full connected vertex coverage after welding. Choose root by nearest donor parent centerline endpoint distance. Map donor junction arc-length fraction to nearest target sample; LAD donor starts at the LM split (target index 2). Map donor X,Z,-Y to provisional atlas L,S,A; apply a uniform scale based on donor/target parent polyline lengths and translate branch root exactly to the target. No nonlinear warping, true lumen skeleton validation, same-case registration, radius measurement, or fused mesh. Donor RCA scaling ~0.54 is substantial and must be reviewed. Septal names are model order rather than verified anatomical numbering. FJ2732 is withheld because its extracted root is 11.59 units from parent. FJ2735/2736 are identified posterior septal candidates, not integrated pending direction/registration review. FJ2676/2673/2677 are likely continuation/child fragments rather than established additional independent ostia; do not attach separately. No nodal artery geometry acquired. Independent conus ostium requires aortic root. Existing baseline GLBs unchanged.

References: https://github.com/olivercase/body_parts_3d_api (FJ mesh name cross-reference and licensing); https://pmc.ncbi.nlm.nih.gov/articles/PMC4404747/ (septal branch anatomy); https://pubmed.ncbi.nlm.nih.gov/18024438/ (nodal artery variation); https://doi.org/10.1038/s41598-023-44633-2 (RCA branch research; repository's academic-only code not imported). New candidate dataset https://doi.org/10.5281/zenodo.23243094 (CCTA rooted graphs, CC BY-NC 4.0; 514 MB centerlines, not yet downloaded or anatomically classified).

The manifest is the source of truth. HTML embeds the same four transformed paths and AM; both script bodies compile. Numerical junction and geometry checks are recorded in manifest. Real browser/WebGL and clinical appearance have not yet been verified for this revision. Do not merge to main yet.


## v0.2.3.2-dev — First-load visibility fix

Atlas-derived side branches now default to visible, including after Reset, in both languages. The composite warning is synchronized on initial load and history restoration; the checkbox remains available to hide the layer. This changes the default from opt-in to opt-out for teaching preview only. All five geometries, source attributions, baseline centerlines and GLBs remain unchanged. Use an exact commit URL for preview acceptance because branch-based third-party previews can be cached. The original report of an absent control on first load could not be independently reproduced in the live browser.


## v0.2.3.3-dev

S1* and S2* corrected using local LAD/PDA direction and D2 opposing constraint. Root positions unchanged. See [SEPTAL_ORIENTATION.md](SEPTAL_ORIENTATION.md) for method, numerical results and limitations. No other branch geometry changed.


## v0.2.3.4-dev

Added PS1* and PS2* as right-PDA posterior septal composites. See [POSTERIOR_SEPTALS.md](POSTERIOR_SEPTALS.md) for mesh provenance, local frame fitting and limitations. Anterior/posterior septal comparison shortcut added. No changes to other branches.


## v0.2.3.5-dev

Recovered distal S3* by contact-seeded mesh extraction. See [ADDITIONAL_SEPTALS.md](ADDITIONAL_SEPTALS.md) for source audit and screened branches. True proximal first septal and nodal arteries remain absent.


## v0.2.4.0-dev

Optional anatomical reference layer added. See [ANATOMICAL_REFERENCE.md](ANATOMICAL_REFERENCE.md). Existing side-branch geometry unchanged; registration mismatch is substantial and not clinical validation.
