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

## Brand integration and narrow phone review — 2026-12-24
- Approved `Coronary_Atlas.svg` added to bilingual headers and used as SVG favicon by commit `77ce2259b1e79cac4e24d36ae3944d4b784c9eb9`. The SVG is self-contained, has no scripts/external references, and is preserved unchanged.
- Chromium at 390×730 (zh and en), 320×640 (en) and 1363×936 (en): artwork loaded, valid favicon reference, theme toggle, readable header and no horizontal overflow. At 320px the inline action labels crowded; stack icon over text at <=350px and hide the nonessential English edition subtitle, reducing tested header height from 110 to 68 CSS px. All four actions remain 44px high.
- Re-tested co-dominance/BOTH/dLCx, A unchanged (LAO 45°/0°), B RAO 28°/CAU 30° with 3× zoom, exit/re-enter compare and paused contrast → full anatomy on mode change in both languages and narrow English layout. Language switch retains angles, selection and theme; desktop left-dominance L-PDA selection passed. No app-origin warning or error in mobile console check.
- Known limit: on a 320×640 viewport with all coronary branches labelled simultaneously, the two small projections may have overlapping labels; use individual territory, zoom/pan or turn labels off in Options. New iPhone Safari/hardware WebGL and actual browser-tab favicon rendering remain unverified. This is not a clinical validation or release to main.


## Final B+ review and release approval — 2026-12-27
- Approved owner feedback: sagittal C-arm support on the head side; fixed patient and table; CRA/CAU ±45° and zero tested in Chromium. Projection equations/geometry unchanged.
- Independent GPT-6.2 Astra high-effort UI/UX review verified desktop behavior. Follow-up implementation: grouped scope-aware selector without search, one shared vessel card and route/legend, full-screen per-view metrics and projection notes, dominance-source shortcut, keyboard focus and semantic angle values.
- Selected segment focus brightens the assigned hue and desaturates/dims the other segments in fused WebGL, cached fused Canvas and the angiographic schematic. Reset/clear restores overview colors. Palette values and fixed anatomy preserved byte-for-byte.
- Chromium desktop and CSS viewport tests (390 × 780 zh, 320 × 640 en): no horizontal overflow, grouped selector present, full-screen A/B metrics visible; keyboard selection focus restored. Tested L-PDA shortcut, language state transfer, clear in full-screen, contrast start/pause and forced Canvas. Actual fresh iPhone Safari hardware and mobile performance remain unmeasured by the agent.
- On December 27 the owner explicitly approved committing the reviewed B+ to develop and merging it back to main. This approval is for educational release only and is not evidence of new independent clinical/anatomic validation. Existing restrictions remain in force.
