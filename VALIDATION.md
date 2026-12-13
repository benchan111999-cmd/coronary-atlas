# v0.2.0-dev — Clinical fidelity / 臨床準確性驗證

Date: 2026-12-13. Atlas author: Henry HUNG, RN.
Baseline: main at 6a67e1bcbf32a04d495861e9f60cd8077441ccb5 (v0.1.0). User accepted outstanding Safari and anatomy checks for that release; acceptance is not independent clinical validation.

## 1. Anatomy and provenance

- Yang et al. Nature Communications 16, 10616 (2025), https://doi.org/10.1038/s41467-025-64940-8
- Upstream data: https://github.com/MEI243/PS-CTA-Plaque-Atlas/blob/main/sample_data/average_shape_results/mean_TREE_shapes.json
- Upstream junctions: https://github.com/MEI243/PS-CTA-Plaque-Atlas/blob/main/sample_data/average_shape_results/TREE_concat_pts.json
- Upstream implementation: https://github.com/MEI243/PS-CTA-Plaque-Atlas/blob/main/build_plaque_atlas.py

The cohort template consists of averaged segments translated to mean branch junctions and coronary ostia. The published method and code do not establish a patient-specific heart surface in this atlas. Source coordinates were not changed in this iteration. The existing LPS assumption is retained explicitly as provisional (world +X left, +Y superior, +Z anterior). The display now projects those three axes rather than showing a fixed superior arrow. Do not treat this as a registration to an actual patient's CT.

Source audit: all 223 retained sample points across 12 parent/branch curves were within 0.0075 source-coordinate units of a point in the upstream data. All nine supplied junction records were within 0.007 units of a sampled parent point. This checks preservation of source points, not anatomical accuracy, vessel diameters, or interpolation error.

## 2. Projection verification

DICOM XA Positioner Module: https://dicom.nema.org/medical/dicom/current/output/chtml/part03/sect_C.8.7.5.html . Detector LAO/CRA positive, RAO/CAU negative. Orthographic model, not a calibrated perspective acquisition.

Numerical audit: 37 primary angles (-90 to 90 by 5 degrees) × 19 secondary angles (-45 to 45 by 5 degrees) × 12 curves = 8,436 length-ratio checks. No projected polyline length exceeded its 3D length. Maximum basis orthonormality error 2.22e-16. These are geometric invariants, not clinical calibration.

The new per-view metric is projected polyline arc length / 3D arc length, expressed as percentage. It does not measure actual lesion length, apparent lumen diameter, image quality, or branch overlap. The two views remain independent.

### Comparison with literature

Reference: Di Mario & Sutaria, Heart 2005, https://pmc.ncbi.nlm.nih.gov/articles/PMC1768997/ (Table 2 and Figures 3–4). Published examples include left main lesions and RCA disease; they are not matched to this cohort template or a normal control.

| Comparison | Expected teaching focus | Model check (length retained; rounded) |
|---|---|---|
| LAO spider 45/CAU 30 | LM bifurcation, mLAD foreshortening | mLAD 47%; pLCx 95% |
| RAO 30/CAU 30 | Proximal LCx and distal LAD; limited mid LAD | pLCx 89%; dLAD 90%; mLAD 64% |
| LAO 40/CRA 30 | LAD and diagonals; distal RCA branches | mLAD 90%; R-PDA 76%; R-PLB 90% |
| RAO 10/CRA 40 | Mid LAD | mLAD 97% |
| RAO 30 straight | Mid RCA | mRCA 95% |
| AP/CRA 30 | RCA crux, PDA/PLB | R-PDA 95%; R-PLB 91% |

The qualitative trend for mLAD elongation in cranial versus spider views agrees with the literature. This is a limited plausibility check only; no matched-case image registration, actual branch opening angle, or overlap score was measured. Patient anatomy and acquisition geometry vary. RAO caudal is not the classic spider view. RCA LAO caudal is kept as an additional teaching comparison.

Both panels now allow a local authorized, de-identified PNG/JPEG/WebP image to be displayed beside the corresponding model. The angle must be set manually; no image is transmitted, no registration or diagnostic overlay is claimed.

## 3. Data acquisition gates

| Source | Relevance | Current status |
|---|---|---|
| CU/FDA https://medschool.cuanschutz.edu/cardiology/research/3d-coronary-imaging/fda-collaboration | Human LCA/RCA 3DM/IGES and source angiograms; suitable for matched reconstruction checks | Source identified; archives not retrieved; verify license and angle metadata before use or redistribution |
| ASOCA https://doi.org/10.1038/s41597-023-02016-2 | 20 normal and 20 diseased CTCA scans, lumen meshes, centerlines | UK Data Service access request required; obtain access and review terms |
| ImageCAS-X https://kitbransby.github.io/ImageCAS-X/ | CCTA centerlines and surfaces with dominance information | Candidate; verify actual availability, license, and branch coverage |
| AI-CVM Cardiac-CT https://ai-cvm.org/cardiac-ct-dataset/ | Same-scan cardiac structures and coronaries | Gated while under review; terms prohibit modified redistribution; not incorporated |

No whole-heart or aortic root surface has been imported. No missing Conus, RV/acute marginal, SA nodal, AV nodal or septal branches have been invented. A patient-specific case with matched heart, aortic root and coronary lumen segmentation, verified physical orientation, and permitted redistribution is required before a patient-specific registration claim. For missing branch reconstruction, check actual ostium, centerline continuity, branch destination and annotation against source anatomy; record case ID and modality. Small vessels may be below CCTA resolution. Do not mix branches from unrelated cases as if one patient.

## 4. Rendering

Added a schematic distance-based filling front, with branch onset derived from parent centerline junction and cumulative path length. The progress slider, replay and pause are synchronized between views. No TIMI frame count, flow velocity, injection volume, or contrast pharmacokinetics is simulated. Darkening uses multiply compositing of vessel masks; it is not a Beer-Lambert forward model or DRR, and does not quantify attenuation.

## 5. Mobile and software testing

Changes: explicit drag-to-rotate toggle (touch devices default to normal page scrolling), larger touch targets, responsive viewport heights, deferred WebGL creation, reduced WebGL pixel ratio for coarse pointers, fallback on context loss.

Completed for both index.html and en.html: JavaScript syntax compilation; mock DOM/Canvas logic smoke test (12 checks per page: two views, LCA presets, metric output, zero/partial fill, fallback 3D mode, reset, animation start/half/end, branch offsets, drawing calls). These tests did not use an actual browser or WebGL context. Real Chrome/Safari interaction, visual review, reference image behavior, and mobile performance of this new development build remain outstanding. Network access was unavailable to the local runtime.

## 6. Merge gate

Keep main unchanged. Before merging: verify real browser rendering and local reference image handling in Chrome and iPhone Safari; ensure selected segment and labels remain synchronized; test independent view controls and reset; document new source permissions, registration accuracy and clinical review before describing it as anatomically validated. Existing v0.1.0 remains public. The develop branch is a work-in-progress, not a released version.

## 2026-12-14 — Optional AM* composite

See [SIDE_BRANCHES.md](SIDE_BRANCHES.md). User reported the first eight v0.2.0 functional acceptance items complete; clinical model limitation acceptance was not checked. This later iteration integrates one optional source-derived AM branch, not a matched-case reconstruction. No clinical validation or real-browser acceptance of the new build is claimed. The preceding historical statements refer to the earlier v0.2.0-dev.
