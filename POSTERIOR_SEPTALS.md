# Posterior septal reconstruction — v0.2.3.4-dev

2026-12-14 · Henry HUNG, RN

Posterior septal arteries arise from the PDA and enter the ventricular septum, with variable anastomoses to anterior perforators. References: Kim 2019 https://pmc.ncbi.nlm.nih.gov/articles/PMC6773898/ ; ESC Working Group coronary anatomy position statement https://doi.org/10.1093/cvr/cvv251 ; AATS anatomy https://www.aats.org/tsra-primer-coronary-artery-anatomy . They are distinct from AV nodal branches. No perfusion territory or anastomotic connection is simulated.

Reopened actual BodyParts3D 4.0 mesh files FJ2692 (PDA parent), FJ2735 and FJ2736 (posterior septal branches), from jixiangying/anatomy. Source is the same atlas family as other starred branches, not the CCTA cohort. Weld mesh vertices on 0.01-unit grid, extract approximate centerlines using graph geodesic endpoint-distance bins (~1.8 units), orient towards closest donor parent endpoint, match parent arc-length fraction to nearest target sample. Both donor meshes have 100% connected coverage after welding. Smooth interior points once using 1:2:1 weights. Use donor parent local tangent and donor chord projected perpendicular to tangent as source frame; map to target PDA tangent and LAD-directed inward vector (orthogonalized) at corresponding normalized target arc-length. Rigid rotation preserves the donor chord angle to the parent while orienting the transverse component into the approximate septal interior. Use parent-length scale 0.525154; this is substantial cross-atlas scaling, not calibrated millimeters. Exact junction; radii illustrative. Original source coordinates and transformation inputs in side-branches.json.

| Branch | Source OBJ | R-PDA sample | Donor gap | Source / target early angle | Source / target chord angle | Source / target length |
|---|---|---:|---:|---:|---:|---:|
| PS1* | FJ2735 | 3 | 0.65 | 100.21° / 102.57° | 125.32° / 125.32° | 21.61 / 9.76 |
| PS2* | FJ2736 | 5 | 0.37 | 70.53° / 71.23° | 76.84° / 76.84° | 21.91 / 9.07 |

Both transformed curves have exact root continuity, strictly increasing inward guide progression at sampled points, positive anterior tip displacement, and chord angle preservation within 0.1 degree. These are numerical checks under assumed LSA axes; not independent validation of septal location or coronary projection. No myocardial mesh or paired CCTA/CAG. PS labels are model order; this version represents right-origin PDA only. No posterior septals assigned to LCx or an invented AV nodal branch. S1/S2 remain unchanged; FJ2732 unsuitable for previous extraction, and no credible proximal first septal donor obtained. No branch radius or GLB update.

Bilingual UI shortcut shows BOTH, turns on atlas branches and sets RAO 10/CRA40 and LAO40/CRA30 for comparison. This is a teaching comparison, not proof of optimal views for posterior perforators. Default RCA view still unchanged. Main remains unchanged. Real Chrome/Safari and WebGL visual testing outstanding.
