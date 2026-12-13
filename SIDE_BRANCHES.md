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
