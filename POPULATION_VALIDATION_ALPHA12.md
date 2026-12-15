# Population representativeness review — alpha.12 (2026-12-15)

**Review checkpoint, not a merge-ready or clinically validated release.** Geometry unchanged. Main branch not updated. This atlas illustrates common *supply patterns*, not a quantified percentage of population geometry, clinical perfusion, or PCI planning.

## Population evidence
- Triantafyllou et al. 2026, 39 studies / 78,591 people, pooled right 82.01%, left 10.39%, balanced 6.40%; separately pooled heterogeneous estimates. https://doi.org/10.1016/j.hjc.2026.09.001
- SCCT 2026 defines dominance by PDA origin and co-dominance by supply from both RCA and LCx. Atlas split posterior supply (R-PDA + L-PLB) follows the STS angiographic recording convention, not the dual-PDA CCTA example. https://doi.org/10.1016/j.jcct.2026.08.014 ; https://www.sts.org/sites/default/files/documents/ACSD_TrainingManual_V2-9_Aug2018.pdf
- Yang et al. 2025, 16,300 CCTA subjects, independently averaged vessel shapes. Reported mean lengths: LAD 145.14, LCx 76.35, RCA 109.27, LM 11.78 mm. Ratio of means RCA/LAD 0.753, LCx/LAD 0.526. This is the source cohort, not validation of independent hearts. https://doi.org/10.1038/s41467-025-64940-8
- Xu et al. 2019, 1,006 CCTA, peri-crux variants within dominance classes. LCx-derived PDA enters posterior IV sulcus obliquely in left dominance; does not establish one required common junction. https://pmc.ncbi.nlm.nih.gov/articles/PMC6462694/
- Kočka et al. 2020, CCTA 100, PDA–PL bifurcation from RCA or LCx; pooled optimal projection LAO 44 / CRA 34 degrees, not a patient-specific or left-only angle. https://doi.org/10.1016/j.jcin.2020.06.042
- CatLet describes 54 combinations of RCA supply, LAD length and diagonal size. Not all variants need to be learner controls. https://pmc.ncbi.nlm.nih.gov/articles/PMC6988012/

## Quantitative comparison
Ratios exclude LM from LAD. Source: previously saved Phase 2A nine-case pilot; eight raw cases not rerun. Case 329 raw checks newly rerun: all 5 SHA256 files match; 1158 left and 139 right points within ImageCAS-X mask; node 643 LCx/PDA/PLB label adjacency. Mask agreement is not independent anatomical proof.
| Comparison | RCA/LAD | LCx/LAD |
|---|---:|---:|
| Yang ratio of means (not independent) | 0.753 | 0.526 |
| Right model | 0.775 | 0.510 |
| Right pilot n=3 (range) | 0.774–1.011 | 0.266–0.544 |
| Left model | 0.602 | 0.847 |
| Left pilot n=3 (range) | 0.301–0.588 | 0.615–0.934 |
| Split supply model | 0.775 | 0.510 |
| Source Co pilot n=3 (unmatched topology) | 1.327–1.913 | 0.757–1.458 |

Left PDA/LCx 0.264 vs source pilot 0.464–0.583; dividing line, endpoint visibility and peri-crux course unresolved. L-PLB/LCx 0.251 vs two labelled pilot values 0.217–0.234. These do not justify arbitrary resizing or establish normal ranges. Retain approved Model B, no new variants.

## Full model mechanical audit
416/416 checks passed; 37 stored curves, 47 specs. 496 sampled inter-curve pairs across the three configurations including optional Ramus. For combined-arc exclusions 5/6/8/10 model units:
- right: 153 pairs; negative proximity flags 5/2/1/1; without Ramus 3/0/0/0.
- left: 190 pairs; negative proximity flags 5/3/1/1; without Ramus 3/1/0/0.
- co: 153 pairs; negative proximity flags 5/2/1/1; without Ramus 3/0/0/0.
Ramus/LAD has persistent sampled negative clearance -0.610 beyond 8 and -0.185 beyond 10 units; overlap flag extent ~10.97 combined arc units. Directly related branches can intentionally intersect near origins. Clearance is a conservative sphere approximation, not exact triangle collision, and thresholds are exploratory, not clinical. No sampled self-proximity flag at 8-unit exclusion. No claim of watertight branch fusion.
Re-run: `node population-audit-alpha12.cjs`. Full numeric audit JSON includes every pair.

## Release gate
- [x] Standard terminology clarified in both pages; right, left and split-supply example remain single selectable modes; not all anatomical variants.
- [x] Data integrity / internal centerline consistency.
- [ ] Independent held-out CCTA validation by dominance and exact topology, with common B/C/G/T landmark definitions, independently confirmed epicardial course.
- [ ] Review Ramus near LAD, branch fusion/visual clarity and true CAG projections.
- [ ] Real browser Safari/WebGL user review of this checkpoint; expert clinical educational review.
- [ ] Population geometry coverage: preregister metrics and criteria, use representative held-out sample, estimate uncertainty by dominance. No coverage percentage can be reported.
No patient images or original datasets republished. No main branch merge.
