# Left LCx terminal bifurcation — 0.3.0-alpha.12

## Decision
User approved Model B as the single representative left-dominant teaching configuration. It replaces the separate L-PLB takeoff of alpha.11 in the development preview only. Evidence of anatomical possibility: JACC Cardiovasc Interv 2020 https://doi.org/10.1016/j.jcin.2020.06.042 (PDA–PL bifurcation from RCA or LCx); SCCT 2026 https://doi.org/10.1016/j.jcct.2026.08.014 ; peri-crux anatomy https://pmc.ncbi.nlm.nih.gov/articles/PMC6462694/ . These do not establish relative prevalence. Case 329 report (user-provided Phase 2B review archive, source VTK node 643) suggests common junction but low L-PLB CT attenuation, unresolved independent branch identity and epicardial course. Raw patient files absent; no independent case validation. No source patient data or images redistributed.

## Geometry
Only L-PLB-left changed. Both daughters now anchor at terminal LCX-left, arc 105.91041197218526; retain original LCx/PDA/PS curves and calibers. Left PLB is a synthetic cubic guided by approximate LV inferolateral reference, length and local separation; chosen controls [[-3.76238368,-32.1888916,-6.13975532],[-2.069086116909525,-40.65537941545237,-3.5998089753642875],[13,-41,-7],[19,-42,-8]]. Right/co and Ramus unchanged, no new public variant. The prior separate-takeoff geometry remains recoverable in alpha.11. PLB radius .72 to .25 retained; existing LCx/PDA shared ring remains, PLB joins as a separate tube; no fused bifurcation mesh. No extension of PDA on single-case evidence. Model units not mm. Approximate BodyParts3D registration is not same-case.

## Numerical checks
{
  "measures": {
    "before": {
      "length": 24.165312304672394,
      "ratio": 0.22816748471357862,
      "anchor": 76.35389045282467,
      "relative": 0.7209290288935627,
      "root": [
        13.67608955,
        -18.21026633,
        -25.36787933
      ],
      "tip": [
        27,
        -32,
        -13
      ],
      "separationToPDARoot": 29.482589200686693,
      "meanWallVertexDistance": 2.5768574845522436,
      "meanLVVertexDistance": 3.9768579586488446,
      "meanRVVertexDistance": 32.3212604429011,
      "maximumOneUnitChordTurn": 6.023808965013072
    },
    "after": {
      "length": 26.611936544179947,
      "ratio": 0.25126836964026644,
      "anchor": 105.91041197218526,
      "relative": 1,
      "root": [
        -3.76238368,
        -32.1888916,
        -6.13975532
      ],
      "tip": [
        19,
        -42,
        -8
      ],
      "separationToPDARoot": 0,
      "meanWallVertexDistance": 2.1362866760324883,
      "meanLVVertexDistance": 10.956352669515326,
      "meanRVVertexDistance": 14.029349831688808,
      "maximumOneUnitChordTurn": 8.046695549364289
    }
  },
  "angles": [
    {
      "caseWindowMM": 2,
      "modelWindow": 2.4851368969737635,
      "LCXtoPDA": 9.657758941393073,
      "LCXtoPLB": 64.59189889216943,
      "PDAvsPLB": 59.34712064713237,
      "childSeparation": 2.45181847178424
    },
    {
      "caseWindowMM": 5,
      "modelWindow": 6.212842242434409,
      "LCXtoPDA": 32.11276933851504,
      "LCXtoPLB": 79.21298920067821,
      "PDAvsPLB": 58.74024944192024,
      "childSeparation": 5.8231851081425345
    }
  ],
  "minimumClearance": [
    {
      "key": "L-PDA-left",
      "clearance": 0.8797975954267765
    },
    {
      "key": "PS1-left",
      "clearance": 1.3341409918807332
    },
    {
      "key": "LCX-left",
      "clearance": 2.6802514305470555
    },
    {
      "key": "PS2-left",
      "clearance": 5.422228879033531
    },
    {
      "key": "RVt2-left",
      "clearance": 27.898360245540037
    }
  ],
  "projections": [
    {
      "name": "RAO caudal",
      "a": -30,
      "b": -30,
      "PLBretention": 0.9171780273446942,
      "PDAretention": 0.869100309455037,
      "projectedChildAngle": 51.50277698760206
    },
    {
      "name": "LAO caudal",
      "a": 40,
      "b": -20,
      "PLBretention": 0.7988298373801761,
      "PDAretention": 0.42153951456550914,
      "projectedChildAngle": 98.76814442029543
    },
    {
      "name": "RAO cranial",
      "a": -10,
      "b": 40,
      "PLBretention": 0.9132504417884318,
      "PDAretention": 0.971470757072797,
      "projectedChildAngle": 31.19537584754229
    },
    {
      "name": "LAO cranial",
      "a": 40,
      "b": 30,
      "PLBretention": 0.9575594730101272,
      "PDAretention": 0.7200329731972943,
      "projectedChildAngle": 56.34135383620792
    },
    {
      "name": "JACC pooled mean",
      "a": 44,
      "b": 34,
      "PLBretention": 0.9528310494892135,
      "PDAretention": 0.7471599133530724,
      "projectedChildAngle": 56.49412439564079
    }
  ],
  "maxAnchorGap": 1.0658141036401503e-14
}

Chord angles use scaled windows (case mm times model LCx length/case LCx length) solely for exploratory relative comparison, not anatomical calibration. Four standard orthographic projections plus pooled JACC mean recorded; no clinical angiographic proof. No actual browser testing or offline GLB export in this revision. Main unchanged.


Post-commit regression: index.html 357/357; en.html 357/357. Simulated DOM/Canvas and mesh-array checks; main remains 6a67e1bcbf32a04d495861e9f60cd8077441ccb5.

Caution: Fitted LV vertex distance worsens from 3.98 to 10.96 and RV distance reduces from 32.32 to 14.03; wall distance improves slightly. This weak reference does not confirm inferolateral epicardial course. Treat alpha.12 as teaching candidate requiring same-case landmarks, not anatomy acceptance.
