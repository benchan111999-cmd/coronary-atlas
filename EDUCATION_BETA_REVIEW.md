# Coronary Angiography Atlas — v0.3.0-beta.1 RC

**Pre-commit candidate / 提交前候選版本** — supervised CCL education only. Representative composite anatomy; not patient-specific diagnosis, calibrated view selection, quantitative measurement, perfusion assessment or PCI planning.

教學範圍：冠脈主幹與分段、代表性三種供應型態、Ramus、正交投照、重疊及縮短原理。共同供應型採 CAG split posterior supply convention (R-PDA + L-PLB)，不是所有 SCCT co-dominant variants。近端 LCx 曲率、合成穿支、Peri-crux 及 LV 心外膜屬未完成解剖研究。近似管徑及分段不能作病人量度。造影充填為表面到達順序，不是生理血流或真實 X-ray。Canvas 以三角面平均深度排序，存在遮疊近似及效能限制。

Frozen source: dominance-model.json Git blob `5e4d76c3bbdb9839d13709dee735a8b77d22083c`; fusion-review2-data.js SHA256 `3c97841998af41b8370e4f6f59a1c59aeb0c5a6535d3ed6317caf51613d59fba`. No anatomy or fixed mesh changes. Original project license and attributions retained. No patient images included.

Evidence: [population audit](POPULATION_VALIDATION_ALPHA12.md), [three-gate review](THREE_GATE_REVIEW_ALPHA12.md), [fusion review](FUSION_REVIEW2_ALPHA12.md), [stability](FUSION_STABILITY_ALPHA12.md). Colorado/FDA 40 reconstruction folders / 160 CAG frames support projection-dependent morphology qualitatively; 98/103 ED bifurcations yielded reference curves, D1/D2/OM relative size and direction descriptive support. No calibrated CAG correspondence or independent held-out CCTA. These remain research objectives, not prerequisites for supervised anatomy education.

Review: verify language, dominance, tree selection, Ramus, both projections, segment/ambiguous junction selection, fill, legacy modes and reset. Safari actual-device regression and independent clinician content signoff remain pending unless user explicitly confirms. Before committing: obtain author approval of candidate; run hosted URL regression after publishing to develop, before main merge. No GitHub writes in this pre-commit pass.

## Pre-commit verification in this session
Model and fixed fusion asset byte-identical to reviewed integration. Candidate HTML initialized in Chromium Canvas, but full browser regression timed out; software WebGL did not initialize in this environment. Do not infer a fresh 36/36 pass. Earlier handoff reported 18/18 per language in software WebGL, not this candidate. Canvas projection caching and playback pacing changed, requiring real-device regression. Independent clinical reviewer signoff not obtained. No hosted preview published or GitHub commit made.

## RC Rev.1 — Bean pre-commit review (2026-12-15)
The author supplied Bean's desktop Chrome review: specified dominance, scope/Ramus, both fused views, independent angle controls and synchronized selection, manual/playback filling, candidate picking, and reset paths passed; the English forced-Canvas and candidate-location copies were local test variants, not the hosted preview. These are reported results, not a new device test by this session.

Text-only correction in index.html and en.html: Crux / peri-crux markers are approximate model references; the anatomical crux is near the posterior AV / inferior interventricular groove junction, not defined by RCA or LCx bifurcation. No model, fused asset, marker coordinate or renderer changes.

References: https://doi.org/10.1016/j.jcct.2026.08.014 ; https://pmc.ncbi.nlm.nih.gov/articles/PMC6462694/ .

Pending: revised private HTTPS preview deployment, integrated iPhone Safari/WebGL and touch regression, mobile Canvas performance, specialist CCL content signoff, author approval before develop commit. No GitHub write or production deployment by this session. Independent CCTA, patient-specific diagnosis, C-arm calibration and PCI planning remain outside the education-release gate.


## Final release disposition (2026-12-15)
The historical pending items above are superseded by the author's approved education-release scope and the [release acceptance record](BETA1_RELEASE_ACCEPTANCE.md). Seven of eight reported device checks passed; mobile multi-candidate precision accepted as a known limitation. No claim of clinical validation.
