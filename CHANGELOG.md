# Changelog

## v0.3.0-beta.2 — 2026-12-27 | Clinical Education Edition
- Owner-selected B+ compact responsive toolbar, bilingual controls, theme toggle, three separate dominance/scope/display groups, contrast filling, and grouped segment selection without search.
- Synchronized selection emphasis: selected vessel remains identifiable in its assigned color with brighter lighting; non-selected vessels are desaturated and reduced in contrast. Clearing selection restores the original palette.
- Shared vessel information card with typical territory/variation caveat, path and color-matched legend (replacing redundant selectors); full-screen dual projection retains per-view model projected-length ratio and teaching notes. 3× zoom/pan, keyboard focus and semantic slider angles retained.
- Corrected sagittal C-arm schematic to head-side support and stationary supine patient/table. Retain separate optional BodyParts3D reference, not geometrically registered to the coronary roadmap.
- Approved SVG logo and responsive header; 6.2 Astra (high) independent UX review and desktop/narrow Chrome functional regression. Owner approved committing and merging on 2026-12-27; no general clinical validation or exact acute/patient-specific measurement claim.
- Fixed lumen geometry, all 18 fusion transport chunks, source model and segment palette are unchanged. Renderer and UI presentation only. Detailed review: [Beta.2 acceptance](BETA2_DEVELOP_ACCEPTANCE.md).

## v0.3.0-beta.1 — 2026-12-15 | Clinical Education Edition
- Approved RC Rev.1 at 2f519b670abd25e01c45a51fe11738adb9767cf8 for supervised CCL coronary anatomy and projection education.
- Author-reported iPhone Safari acceptance: 7/8 checks passed (dominance, Ramus and vessel scope, four rendering modes, dual projections and synchronized selection, continuous fill and animation, reset, specialist teaching content). Individual LM/LAD/LCx/Ramus touch selection passed. Precise multi-candidate junction touch not confirmed due to zoom/touch limitations; explicitly accepted as a non-blocking known limitation.
- Preserve source model blob `5e4d76c3bbdb9839d13709dee735a8b77d22083c` and byte-identical assembled fusion data SHA-256 `3c97841998af41b8370e4f6f59a1c59aeb0c5a6535d3ed6317caf51613d59fba`, nine fixed meshes, all 18 transport chunks and renderer unchanged.
- Mobile fused Canvas fallback performance remains incompletely verified; improve touch tolerance, pinch zoom/pan and fallback performance in a later version. Independent CCTA, peri-crux, LCx curvature and calibrated CAG remain separate research. Not a diagnostic, patient-specific view-selection, measurement or PCI planning tool.
- Version display and release documentation only; no executable code or anatomical changes from approved preview.


### Alpha.12 fusion stability regression — 2026-12-15
- Record local field-padding and near-zero regularization study, LCx/Ramus and LAD/D1 fusion corrections, 54/54 regression tests and 6/9 extra-grid tests. No change to source anatomy or Review 2. Independent anatomy and CAG validation remain open.

### Alpha.12 Fusion Review 2 checkpoint — 2026-12-15
- Record author-reported Review 1 Safari/WebGL completion. Recompute segment candidates and continuous per-vertex surface arrival in offline Review 2, retaining identical mesh geometry; 18 Canvas combinations tested. New WebGL regression, online integration and independent clinical evidence remain open.

### Alpha.12 simplified fusion review — 2026-12-15
- Record 95% quadric mesh reduction, nine candidate geometry and GLB reload checks, independent offline triangle preview and 18 Canvas fallback combinations. Existing teaching pages and source anatomy unchanged. WebGL/Safari and independent CCTA still open.

### Alpha.12 full-tree fusion checkpoint — 2026-12-15
- Record separate complete RCA/LCA implicit fusion, LCx/OM1 handle isolation, targeted local blend 9/9 mesh tests at .12, sensitivity failures and 9 GLB reloads. No source or teaching-page geometry change. No merge.

### Alpha.12 local LM fusion research — 2026-12-15
- Record twelve local implicit fusion checks and three exported local GLB reload checks. No learner-facing changes; independent CCTA and full-tree seam review remain open.

### Alpha.12 three-gate review — 2026-12-15
- Record like-for-like LV/RV directional comparison, actual web Ramus triangle intersection audit and candidate-screen limitations. No geometry changes; independent raw CCTA and clinical anatomy gates remain open.

### Alpha.12 population review checkpoint — 2026-12-15
- Document population evidence and whole-model numerical audit; clarify split posterior supply vs SCCT co-dominance in both teaching pages. Geometry unchanged; independent anatomical and browser validation remain open. No merge.

## 0.3.0-alpha.12 — 2026-12-14
- Adopt user-selected common terminal LCx/PDA/PLB bifurcation for representative left dominance; only L-PLB-left geometry and anchor changed. Preserve other configurations and original source. Literature-supported candidate, not clinically validated.

## 0.3.0-alpha.11 — 2026-12-14
- Reconstruct left and co-dominant L-PLB separately; co LCx terminal continuation with shared ring, preserve left peri-crux and right geometry. Record reference-surface and sampled clearance audit.

## 0.3.0-alpha.10 — 2026-12-14
- Shorten AM teaching branch across dominance modes; refine left RCA terminal taper and add two representative terminal RV branches. Retain original source and right/co trunks.

## 0.3.0-alpha.9 — 2026-12-14
- Replace left LCx/PDA hairpin with tangent-guided peri-crux transition and shared distal landmarks; reparent PS local frames and share tube seam. Preserve right/co and source geometry.

## 0.3.0-alpha.8 — 2026-12-14
- Add mutually exclusive right, left and co-dominant representative models; Ramus independent.
- Left RCA shortened; LCx synthetic extension, common PDA groove proxy and posterior septal reparenting. Preserve original source geometry and historical GLBs.

## 0.3.0-alpha.7 — 2026-12-14
- SCCT 2026 terminology and fractional RCA/LAD segmentation; keep source geometry, radii and junctions unchanged.
- Display L-PLB† as source-labelled candidate, L-PDA stays hidden; update selected vessel details and limitations.
- Exact cut points in rendering and contrast timing; historical GLBs unchanged.

## 0.3.0-alpha.6 — 2026-12-14
- Literature-guided projection presets and branch-specific notes; internal projection retention/overlap audit.
- Remove hidden anatomy payload and reference uploader; improve contrast masks, mobile Canvas resolution, animation-frame scheduling and line hit testing. Geometry and main unchanged.

## 0.3.0-alpha.5 — 2026-12-14
- Correct S1 representative teaching curve while retaining landmark root, length and anatomical caveats.
- Common arc-length radius profiles and shared segment rings in WebGL, consistent Canvas radii; no claim of fused online lumen.
- Add developer-only implicit union GLB export and QA script; actual export/reload tested, local LCx–OM1 smooth-min repair and Euler topology gate. Original data and main unchanged.

## 0.3.0-alpha.4 — 2026-12-14
- Single learner-facing CCTA model; remove native/landmark comparison navigation and hide unvalidated anatomy overlay controls.
- Alpha.2 audit retains original main vessel geometry; alpha.3 remaps Conus/RV1 against fixed AM; alpha.4 remaps S1–S3 with native local-frame geometry. S1 projection limitation explicitly recorded.
- Fractional branch junctions and exact contrast path offsets; retain original source files. Ramus independent variant; left-dominance alternatives withheld.

## 0.3.0-alpha.1 — 2026-12-14
- Add separate native/CCTA landmark audit, ten branch origin comparisons and eight unapproved root candidates.
- Add bilingual comparison viewer. No coronary geometry modified; main unchanged.

## v0.2.5.0-dev — 2026-12-14
- Add separate same-atlas BodyParts3D native coronary and cardiac anatomy module with 16 coronary meshes and 6 cardiac structures.
- Add bilingual two-way navigation; preserve cohort roadmap geometry and interaction.
- Native surface/centreline evidence and cavity audit; no forced fusion or invented branches.

## 0.2.4.1-dev — 2026-12-14
- Add ventricular and atrial wall references, groove/ostial proxies and revised RCA landmark fit.
- Record residuals and exploratory containment. Coronary geometry unchanged.

## v0.2.4.0-dev — 2026-12-14
- Add optional BodyParts3D ventricular cavity and ascending aorta reference, LAD–PDA schematic ribbon and fit residual overlay.
- Add bilateral anatomy study shortcut, preserve default coronary view and Reset.
- Record similarity fit residuals and exploratory cavity checks. Registration is not clinically validated; no coronary geometry changed.

## v0.2.3.5-dev — 2026-12-14
- Recover distal S3* from FJ2732 using root-seeded geodesic extraction; add to the existing LCA roadmap.
- Add bilingual notes on first major septal, LAD segmentation and conduction-system blood supply; no invented nodal or proximal branches.
- Record other mesh candidates and limitations.

## v0.2.3.4-dev — 2026-12-14
- Integrate BodyParts3D mesh-derived PS1* and PS2* into the existing right PDA; use a local inward frame while preserving donor chord angles.
- Add bilateral anterior/posterior septal comparison shortcut; retain prior defaults and branch controls.
- Document geometry, attribution and unresolved clinical validation in POSTERIOR_SEPTALS.md.

## v0.2.3.3-dev — 2026-12-14
- Correct S1*/S2* direction using a local LAD/PDA guide and opposing D2 constraint; retain donor-derived curved paths with one smoothing pass.
- Keep roots, other branches, original centerlines and GLBs unchanged.
- Document before/after angles, projection checks, and unvalidated clinical limitations in SEPTAL_ORIENTATION.md.

## v0.2.3.2-dev — 2026-12-14
- Show atlas-derived side branches by default on first load and reset in both languages, with composite warning immediately visible. Users can still hide the layer.
- Synchronize checkbox and model on initialization and browser history restoration.
- Use commit-specific preview URLs during acceptance to avoid stale branch previews. No geometry changes.

## v0.2.3.1-dev — 2026-12-14
- Add BodyParts3D mesh-derived Conus*, RV1*, S1* and S2* to existing RCA/LCA roadmaps.
- Retain AM*, optional composite layer, original CCTA mean data and baseline GLBs.
- Record branch provenance, junction mapping, licensing and outstanding clinical verification.

## v0.2.3-dev — 2026-12-14
- Add optional BodyParts3D-derived AM* branch in the existing RCA roadmap, with provenance and clear composite warning.
- Use common branch manifest and parent-dependent contrast filling. LCA geometry unchanged; remaining branch acquisition pending.
- Keep main and baseline GLBs unchanged; clinical and real-browser review pending.

## v0.2.0-dev — 2026-12-13
- Preserve v0.1.0 main and develop independently.
- Add projected anatomical axes, selected-segment foreshortening metrics, and local reference angiogram comparison.
- Add schematic contrast filling animation and overlap darkening.
- Improve touch controls, responsive sizing and WebGL fallback.
- Record data-source and numerical audit in VALIDATION.md; no patient-specific anatomy registration or matched clinical validation claimed.
- Real browser and Safari acceptance of this development build remain pending.

## v0.1.0 — 2026-12-13
- Prepared bilingual Traditional Chinese (Hong Kong) and English pages.
- Added Henry HUNG, RN attribution, educational-use warning, source credit and third-party licence.
- Prepared GitHub Pages static deployment and retained original model geometry.
- Clinical validation and live WebGL verification remain outstanding.
