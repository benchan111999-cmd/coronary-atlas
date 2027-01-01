# Coronary Angiography Atlas | 冠狀動脈造影圖譜

**Henry HUNG, RN · v0.3.0-beta.2 · Clinical Education Edition · 2026**

A bilingual Clinical Education Edition for supervised CCL nurse and trainee learning. / 供心導管室護士及學員在督導下使用的雙語教學 Beta 版。

[English](en.html) | [繁體中文](index.html)

## Features / 功能

- Dual projections with independent RAO/LAO and cranial/caudal controls / 雙畫面獨立投照角度。
- Synchronized segment selection and moving labels / 同步血管選擇及動態標籤。
- Fixed-fusion WebGL rendering with Canvas fallback and offline angiographic schematic / 固定融合 WebGL、Canvas 後備及離線造影示意。
- Fixed fused lumen with continuous surface filling and junction candidates / 固定融合管腔、連續充填及分叉候選。
- Separate historical GLB models and sampled centreline JSON / 歷史模型及中心線數據。
- Compact bilingual toolbar, light/dark theme, segment-coloured fused lumen, angiographic filling, 3× zoom and full-screen dual-projection compare workspace. / 精簡雙語工具列、明暗模式、分段色彩融合管腔、造影充填、3 倍放大及雙窗比較。
- Grouped segment selection (no search required), synchronized selection focus, one shared vessel information/route/legend card, model projected-length comparison, head-side sagittal C-arm orientation, and optional separate heart atlas (not registered to the roadmap). / 分組選段、同步選段焦點、共用血管資料／路徑／圖例、模型投影長度比較、頭側 C-arm 示意及獨立心臟參考（未與主圖配準）。

## Deployment / 發佈

Upload the contents of this release directory (not the enclosing directory) to the root of the `main` branch. In Settings → Pages, select Deploy from a branch → main → /(root) → Save. The intended address is https://benchan111999-cmd.github.io/coronary-atlas/ . Open index.html locally for a preview; English is en.html. Switching languages in the same tab preserves dominance, scope, mode, selection, theme and projection/zoom/pan settings; the full-screen compare dialog itself is not preserved. / 同一分頁切換語言會保留主要操作狀態，但不保留全屏比較視窗的開啟狀態。

## Data and limitations / 數據與限制

Yang X, Zhang J, Song Y et al. *Nature Communications* 16, 10616 (2025). https://doi.org/10.1038/s41467-025-64940-8 . The upstream repository provides cohort mean shapes, not an individual normal anatomy. This atlas uses sampled and rounded mean centrelines. Radii and segment boundaries are approximate; assumed orientation is uncalibrated. Minor branches are absent from the source. Variant branches shown together do not represent one individual. Orthographic projection is not a physical X-ray simulation. Not clinically validated, not for diagnosis or PCI planning.

本圖譜以群體數據及代表性合成分支建立教學模型，並非個別病人的解剖。管徑、分段界線及投照方向為近似值。不可用於臨床診斷、量度、精確投照選擇或 PCI 規劃。

## Attribution / 授權

Original project software: [Apache-2.0](LICENSE). Original instructional text, diagrams and exercises: [CC BY-SA 4.0](LICENSE-CONTENT). These grants apply only to material the contributors may license. Project branding/logo is excluded. Embedded or combined third-party data retain their source-specific terms; see [NOTICE](NOTICE.txt) and [third-party Apache 2.0 licence](THIRD_PARTY_LICENSE.txt).

直接來源 BodyParts3D 4.0 的 22 個 OBJ 已核對，官方授權為 CC BY 4.0；GraftViewer 衍生的 AM／歷史參考曲線及相關改編保留 CC BY-SA 2.1 Japan。見 [來源核對表](BODY_PARTS3D_SOURCE_AUDIT.csv) 及 [NOTICE](NOTICE.txt)。原創程式採 Apache-2.0，原創教學內容採 CC BY-SA 4.0，品牌除外。第三方資料、原始影像及研究數據不受此新授權覆蓋。 Existing per-file legacy licence fields remain historical source-provenance evidence; the updated NOTICE distinguishes the direct official grant from independent adaptations. The educational disclaimer is unchanged.

## Files

`index.html`, `en.html`: standalone bilingual views; `centerlines.json`: modified source coordinates; `build_glb.py`: model generator (numpy, scipy, trimesh); `*.glb`: independent segment meshes; `.nojekyll`: static Pages deployment.


## Landmark mapping (development only)
[Interactive audit](landmark.html) · [Method and QA](LANDMARK_MAPPING.md) · [Data](landmark-mapping.json). Candidate roots are not applied to the master CCTA model.


## Single learner-facing roadmap (alpha)
The native and landmark pages are developer evidence tools only, not alternate learner models. See [refinement record](REFINEMENT_ALPHA.md) and [refined branches](refined-side-branches.json). The main release remains unchanged; S1 and clinical validation still outstanding.


## Alpha.5 lumen
[Method and limitations](LUMEN_ALPHA5.md). Offline export: `python -m pip install numpy scipy scikit-image trimesh` then `python export_alpha5.py`. The web teaching model does not require exported files. Clinical and browser review remain open.


## Alpha.6 angiographic presentation
[Internal audit and limitations](ANGIO_ALPHA6.md) · [Projection audit JSON](projection-audit-alpha6.json). Single learner-facing model; clinical validation remains open.


## Alpha.7 segmentation
[SCCT-aligned model landmark audit](SEGMENTATION_ALPHA7.md). L-PLB† is a development candidate; AM*, S1* and LAD endpoint are approximate landmarks. The prior GLB exports and alpha.6 projection audit are historical.


## Alpha.8 coronary dominance
[Dominance reconstruction and limitations](DOMINANCE_ALPHA8.md). Right default, left and co options, independent Ramus. Left-sided synthetic anatomy is educational only; source data retained.


## Alpha.9 peri-crux
[Reconstruction and evidence](PERICRUX_ALPHA9.md) · [Numerical QA](pericrux-audit-alpha9.json). Representative left-sided teaching reconstruction, not clinically validated.


## Alpha.10 RV supply
[Method and limitations](RV_SUPPLY_ALPHA10.md). Synthetic terminal RV branches are not measured anatomy.


## Alpha.11 posterolateral supply
[Evidence and reconstruction](POSTEROLATERAL_ALPHA11.md) · [Numerical audit](posterolateral-audit-alpha11.json). Synthetic teaching geometry; not matched CCTA.


## Alpha.12 left terminal bifurcation
[Decision, evidence and method](TERMINAL_BIFURCATION_ALPHA12.md) · [Numerical audit](terminal-bifurcation-audit-alpha12.json).


## Alpha.12 population review checkpoint (2026-12-15)
[Population evidence and merge gates](POPULATION_VALIDATION_ALPHA12.md) · [Full mechanical audit](population-validation-alpha12.json) · `node population-audit-alpha12.cjs`. Geometry unchanged. Not merge-ready; CAG split-supply terminology clarified.


## Three-gate review (2026-12-15)
[Independent CCTA, peri-crux/LV and Ramus review](THREE_GATE_REVIEW_ALPHA12.md) · [Numeric record](three-gate-review-alpha12.json) · `node ramus-mesh-audit-alpha12.cjs`. No geometry changes; all three gates remain open.


## Alpha.12 local LM fusion research
[Local fusion results and remaining gates](LM_FUSION_ALPHA12.md) · [Numerical summary](lm-fusion-audit-alpha12.json) · [Pinned proximal snapshot](lm-fusion-snapshot-alpha12.json). Geometry and web surfaces unchanged; not merge-ready.


## Alpha.12 full-tree fusion research
[Complete RCA/LCA fusion research and review gates](FULL_TREE_FUSION_ALPHA12.md) · [Numerical summary](full-tree-fusion-audit-alpha12.json). Research GLBs provided separately; existing web mesh and geometry unchanged. Not merge-ready.


## Alpha.12 simplified fusion review
[Mesh reduction and offline preview results](SIMPLIFIED_FUSION_ALPHA12.md) · [Numerical summary](simplified-fusion-audit-alpha12.json). Standalone review artifact and reproducibility package distributed separately; live teaching pages unchanged, not merge-ready.


## Alpha.12 Fusion Review 2
[Segment candidate and continuous surface arrival review](FUSION_REVIEW2_ALPHA12.md) · [Numerical and browser audit](fusion-review2-audit-alpha12.json). Review 1 Safari/WebGL test reported completed by author. Review 2 is an offline artifact; live teaching pages unchanged. Not merge-ready.


## Alpha.12 fusion stability regression
[Grid robustness and remaining gates](FUSION_STABILITY_ALPHA12.md) · [Numerical summary](fusion-stability-audit-alpha12.json). Review 2 and teaching pages unchanged; 54/54 tuned-grid regression, 6/9 additional-grid test. Not merge-ready.


## v0.3.0-beta.1 — 2026-12-15 | Clinical Education Edition
- Approved RC Rev.1 at 2f519b670abd25e01c45a51fe11738adb9767cf8 for supervised CCL coronary anatomy and projection education.
- Author-reported iPhone Safari acceptance: 7/8 checks passed (dominance, Ramus and vessel scope, four rendering modes, dual projections and synchronized selection, continuous fill and animation, reset, specialist teaching content). Individual LM/LAD/LCx/Ramus touch selection passed. Precise multi-candidate junction touch not confirmed due to zoom/touch limitations; explicitly accepted as a non-blocking known limitation.
- Preserve source model blob `5e4d76c3bbdb9839d13709dee735a8b77d22083c` and byte-identical assembled fusion data SHA-256 `3c97841998af41b8370e4f6f59a1c59aeb0c5a6535d3ed6317caf51613d59fba`, nine fixed meshes, all 18 transport chunks and renderer unchanged.
- Mobile fused Canvas fallback performance remains incompletely verified; improve touch tolerance, pinch zoom/pan and fallback performance in a later version. Independent CCTA, peri-crux, LCx curvature and calibrated CAG remain separate research. Not a diagnostic, patient-specific view-selection, measurement or PCI planning tool.
- Version display and release documentation only; no executable code or anatomical changes from approved preview.

Earlier alpha checkpoints below/above are historical, not current education-release gates. See [education review](EDUCATION_BETA_REVIEW.md) and [release acceptance](BETA1_RELEASE_ACCEPTANCE.md).

## Beta.2 candidate history — 2026-12-24
The owner selected the compact B+ interface for integration into develop; Beta.2 was subsequently approved and merged to main on 2026-12-27. See [candidate acceptance and limitations](BETA2_DEVELOP_ACCEPTANCE.md).
