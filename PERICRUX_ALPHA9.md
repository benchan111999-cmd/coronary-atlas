# Peri-crux anatomical refinement — 0.3.0-alpha.9

## Evidence and scope
Xu et al. 2019 (https://pmc.ncbi.nlm.nih.gov/articles/PMC6462694/, Figure 3 and Table 2) studied 1,006 CCTA cases, including 60 left-dominant Type 0 examples, describing an anterior turn from LCx on the diaphragmatic surface into the posterior interventricular sulcus obliquely. This supports qualitative direction, not a fixed angle or our coordinates. The 2024 pictorial review https://www.mdpi.com/2077-0383/13/13/3920 illustrates dominance variants. No matched left-dominant CT or validated AV groove surface. Assumed model axis convention remains unverified.

## Method
Preserve the entire source LCX through its original end. Replace alpha.8 synthetic tail and copied proximal right-PDA with a cubic curve from source LCX endpoint toward R-PDA sample index 7, controls 13/12 units along source and target tangents; 60 intervals. Split the named LCx/PDA at first sampled point after index 20 within 6 units of previous PDA polyline (index 46). This is a segmentation proxy, not an observed crux; it is 19.95 units away from old R-PDA origin. Preserve R-PDA samples 7 onward as shared distal landmarks only. PS1/2 transferred by normalized arc fractions and orthonormal local PDA tangent / LAD-facing frame; preserve existing branch lengths, not validated septal tissue. L-PLB root and curve unchanged. Set continuous illustrative radius 1 at LCx/L-PDA transition; 3D shared cross-key tube ring, original other geometries unchanged. Right/co unchanged; Ramus independent.

## Numeric checks
{
  "oldJoinDeg": 131.76587760170477,
  "newJoinDeg": 2.5368092024525986,
  "newLcxLength": 105.91041197218526,
  "newPdaLength": 27.95052590031885,
  "oldLcxLength": 118.3557557089169,
  "oldPdaLength": 42.11061643831213,
  "lcxSourceEndJoinDeg": 2.9273067328384923,
  "distalMergeDeg": 2.5553733129301794,
  "maxTurn": 8.506532928915547,
  "anteriorProgress": 33.08000000000001,
  "anteriorMonotone": true,
  "rootDisplacement": 19.953723170354678,
  "rootDistanceToReferencePDA": 5.42579559435861,
  "sharedDistalLength": 20.361958243227832,
  "sharedDistalFraction": 0.7285000044666619
}

[
  {
    "id": "PS1-left",
    "fraction": 0.22850025528523618,
    "root": [
      -3.5936825260738248,
      -34.948796075191616,
      -0.8716552877952293
    ],
    "previousRoot": [
      -14,
      -33.120000000000005,
      -3.239999999999995
    ],
    "lengthBefore": 9.761624263658302,
    "lengthAfter": 9.761624264732747,
    "inwardProxy": 5.386580948641438,
    "lengthDelta": 1.074445421522796e-9,
    "newRootToOldRoot": 10.827972807899261
  },
  {
    "id": "PS2-left",
    "fraction": 0.37346412832527376,
    "root": [
      -0.1323877834038436,
      -35.6285773856308,
      1.102999755642904
    ],
    "previousRoot": [
      -8.049999999999997,
      -34.18000000000001,
      -2.5999999999999943
    ],
    "lengthBefore": 9.06814115090924,
    "lengthAfter": 9.068141147548431,
    "inwardProxy": 6.816605045249712,
    "lengthDelta": -3.3608085203695737e-9,
    "newRootToOldRoot": 8.859975555544437
  }
]

All 28 parent junctions within 1e-6 units. Orthographic local projected turn comparisons for four views: [{"name":"RAO caudal","a":-30,"b":-30,"oldJoinDeg":165.5720675833559,"newJoinDeg":38.73433267135675,"pdaRetention":86.9100309455037},{"name":"LAO caudal","a":40,"b":-20,"oldJoinDeg":162.49779654436364,"newJoinDeg":0.185861573105066,"pdaRetention":42.153951456550914},{"name":"RAO cranial","a":-10,"b":40,"oldJoinDeg":125.73786253522516,"newJoinDeg":2.6743225917261864,"pdaRetention":97.1470757072797},{"name":"LAO cranial","a":40,"b":30,"oldJoinDeg":133.67671429163227,"newJoinDeg":1.6993878601913666,"pdaRetention":72.00329731972943}]. Sampled nonlocal clearance recorded in JSON; no physical collision or clinical proof. Small local turns quantify smoothing, not a prescribed physiological angle. Offline GLBs historical, not regenerated. Main unchanged. Clinical, actual Safari/WebGL and myocardium verification pending.


## Post-commit regression and L-PLB proximity
281 checks per language passed in a simulated DOM/Canvas and generated tube mesh arrays. All three dominance modes, Ramus, contrast offsets, segment boundaries, updated curves, and identical LCx/PDA seam vertex/normal arrays tested. Main unchanged. L-PLB source geometry retained. Sampled clearance sensitivity (0.25 unit spacing; sum of arc distances from the common ostium used as exclusion window): [{"cutoff":5,"clearance":-0.9707541595935137},{"cutoff":8,"clearance":-0.6463326333341072},{"cutoff":10,"clearance":-0.4528297854714787},{"cutoff":12,"clearance":-0.22999423238134087}]. Negative clearance near the ostium reflects intersecting illustrative tubes and may indicate an extended shallow junction; it is not evidence of a separate anastomosis. No watertight fused mesh or true collision validation.
