# v0.3.0-beta.2 candidate — develop integration (2026-12-24)

The owner selected the B+ compact toolbar and approved integration into `develop` only. This is a supervised CCL teaching candidate; neither this commit nor the checks below constitute clinical validation or authorization to release `main`.

## Preserved baseline
- Parent: Beta.1 `61f0b2159aea64a7e3b7b27a735828413568321b`.
- The 18 fixed fusion transport chunks, assembled data, model JSON and GLB files are byte-identical to the parent. Assembled fusion SHA-256: `3c97841998af41b8370e4f6f59a1c59aeb0c5a6535d3ed6317caf51613d59fba`.
- Inline DATA, lumenSpecs and lumenAnchors values in both HTML entry points match the parent.
- Renderer changes presentation (palette, theme, shading and selection); the geometrical assets are not regenerated.
- Preserve Beta.1 risk disclosures, source attributions, and historical records. Independent heart contours are a separate reference, not registered to the coronary model.

## Interface and regression review
- The approved compact groups, dual-projection workspace, bilingual labels, colour palette, legends, contrast playback, 3× zoom, pan and collapsible learning resources are retained. Remove private preview labels and backlink; retain the prior crux interpretation and no-measurement limitations in the disclaimer.
- Repair a display-mode transition observed during pre-commit review: after pausing simulated filling, changing the display mode now restores 100% filling to prevent an apparently interrupted anatomical tree. Playback still works in either mode.
- Chromium, 390 × 730 CSS-pixel frames: both languages loaded; forced Canvas (zh) and default renderer (en) showed fused trees. Tested light/dark, left/right/co-dominance, scope, dLCx picker, shared selection, RAO 28° / CAU 30° at B with A unchanged, 3× zoom, closed/reopened Compare preserving selection and B angles, contrast start/pause, mode-switch restore, Ramus and independent heart reference, language transfer, reset and glossary. Final re-test in both languages confirmed 14–15% paused fill → 100% after switching mode; selection/angle/zoom regression passed.
- Chromium desktop 1363 × 936: loaded and selected L-PDA in a left-dominant all-vessel view with side-by-side projections. No application warning/error was observed in the final mobile console check; browser-extension metadata errors were unrelated.
- Actual iPhone Safari, hardware WebGL, precise LM junction picking and quantitative mobile performance are not newly verified. Do not infer a device acceptance or patient-specific accuracy claim.
- CAG angles are uncalibrated; regional supply, segment intervals and branches are teaching approximations. No clinical diagnosis, measurement, patient-specific view selection or PCI planning.

Prior accepted release: [Beta.1](BETA1_RELEASE_ACCEPTANCE.md).
