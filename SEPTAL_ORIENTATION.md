# Septal orientation correction — v0.2.3.3-dev

2026-12-14 · Henry HUNG, RN

## Evidence and method
Kim SD, Anatomy of the septal perforating arteries of the heart (2019): https://pmc.ncbi.nlm.nih.gov/articles/PMC6773898/ . Septal perforators typically arise approximately at right angles and penetrate the septum, with variable anatomy. Cranial views distinguish septal from diagonal branches: https://pmc.ncbi.nlm.nih.gov/articles/PMC10894027/ . BodyParts3D source: https://pmc.ncbi.nlm.nih.gov/articles/PMC2686534/ (MRI-based atlas with illustrator refinements). No matched CCTA or CAG, no actual segmented septal surface.

Re-opened FJ2631, FJ2737, FJ2734, FJ2733, FJ2732 and FJ2692 OBJ. Verified source centerline extraction and original S1/S2 branch orientation. FJ2734 donor initial angle 137.8 deg, FJ2733 104.2 deg. FJ2732 has a donor mesh vertex within 0.22 source units of the parent centerline, but the previous two-ended extraction gives an 11.59-unit origin gap and folds; withheld rather than guessing its true root. No new proximal perforator is claimed. S1/S2 still originate distal to D2 and labels describe only model order.

For each existing root: calculate local downstream LAD tangent using adjacent points; match normalized LAD arc-length from LM bifurcation to corresponding right-PDA arc-length; project root-to-PDA direction into the plane perpendicular to LAD; subtract 0.65 times the unit projected D2 outward direction and normalize. The 0.65 is an explicit teaching regularizer, not a fitted physiological constant. The resulting direction is a local inward proxy only, not a registered interventricular septal plane. Smooth old interior points with one 1:2:1 pass; rotate the entire smoothed shape using orthonormal chord-aligned frames whose secondary axes are donor local LAD tangent projected off the donor chord and target LAD tangent. Root and radius estimates are unchanged. The chord angle is 90 degrees by construction, not independent evidence of anatomy. Smoothing changes length; old and new coordinates and all transform inputs are preserved in side-branches.json.

| Branch | Early angle before | After | Chord angle before | After | Length before | After |
|---|---:|---:|---:|---:|---:|---:|
| S1* | 130.6° | 110.7° | 157.5° | 90.0° | 19.8 | 18.7 |
| S2* | 132.8° | 96.3° | 129.2° | 90.0° | 22.7 | 18.6 |

Projection QA: signed 2D cross product of local LAD tangent and branch chord vs projected D2 direction. Opposite signs indicate opposite local sides, not non-overlap of entire vessels. Tested RAO 10/CRA40, LAO40/CRA30 and AP/CRA30; corrected S1 and S2 are on opposite local sides from D2 in all six checks. Both distal chords point rightward and posteriorly in provisional LSA coordinates; guide progress increases strictly at all sampled points. Zero root gaps. These are internal geometric checks; actual X-ray image orientation and C-arm calibration remain unverified. Neither clinical validity nor matched-case registration claimed. Do not infer myocardial coverage, branch order or patient-specific directions.

RCA AM/Conus/RV1, baseline centerlines, GLBs and main unchanged. The modified BodyParts3D-derived coordinates retain CC BY-SA 2.1 Japan. Actual browser, Safari, clinical review pending.
