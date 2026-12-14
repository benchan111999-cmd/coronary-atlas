# RV coronary supply refinement — 0.3.0-alpha.10

## Evidence
Gupta et al., Cardiovasc Pathol 2013;22:179–182 (online 2012), https://pubmed.ncbi.nlm.nih.gov/22995626/ : left-dominant hearts exhibit variable ventricular and posterior ventricular branches, posterior ventricular branch lengths 5–15 mm in the small dissection series. https://pmc.ncbi.nlm.nih.gov/articles/PMC4919754/ and https://pmc.ncbi.nlm.nih.gov/articles/PMC12060931/ describe marginal supply of RV free wall and course toward apex. No validated normal AM length or mandated terminal branching pattern. SCCT 2026 https://doi.org/10.1016/j.jcct.2026.08.014 : RV acute margin defines mid/distal RCA boundary, AM origin only a proxy.

## Changes
AM retains first 33 source-derived points and identical ostium in all modes, 81.67 to 46.31 model units, distal taper to .15. Not measured normal length; does not use LAD tip as new endpoint. Left RCA retains original cohort RCA through sample 22, 69.00 to 75.27 units, then continues via synthetic RVt2†; RVt1† arises at sample 21. Two terminal branches are illustrative, not extracted from an actual left-dominant patient or registered RV surface. Terminal continuation shares ring and radius with RCA; no abrupt truncation at AM+20%. Both taper to .11; not actual measured diameters. Retain acute-margin proxy and p/m RCA boundaries. Other source and left peri-crux curves unchanged. Ramus independent; right/co RCA trunks unchanged. Terminal branches do not receive SCCT numbers. No R-PDA or R-PLB in left mode.

## QA
{
  "AM": {
    "before": 81.6660265583891,
    "after": 46.30911140426921,
    "root": [
      -43.87,
      -20.33,
      22.319999999999993
    ],
    "tip": [
      -10.375,
      -37.079,
      33.828
    ],
    "preservedSourcePrefix": 33
  },
  "RCA": {
    "before": 69.00044307205415,
    "after": 75.26713482402508,
    "AMarc": 62.04690694027948,
    "terminalContinuationLength": 13.251937408643048,
    "terminalJoinAngle": 2.5447965979543015
  },
  "terminalBranches": [
    {
      "id": "RVt1-left",
      "controls": [
        [
          -39.61,
          -26.049999999999997,
          15.739999999999995
        ],
        [
          -38.61,
          -29.049999999999997,
          17.139999999999993
        ],
        [
          -35,
          -33.5,
          19.3
        ],
        [
          -31.7,
          -35.5,
          19.5
        ]
      ],
      "length": 13.125476448046761,
      "anchor": 71.84326274697548
    },
    {
      "id": "RVt2-left",
      "controls": [
        [
          -37.88,
          -27.25,
          13.040000000000006
        ],
        [
          -36.263117162259626,
          -28.37153722849044,
          10.516541235896534
        ],
        [
          -31.3,
          -32.4,
          8.1
        ],
        [
          -27.8,
          -34,
          9.5
        ]
      ],
      "length": 13.251937408643048,
      "anchor": 75.26713482402508
    }
  ],
  "maxRootGap": 1.0658141036401503e-14,
  "lowestClearance": [
    {
      "mode": "left",
      "k": "RCA-left",
      "o": "RV1-left",
      "min": 0.738338631323701
    },
    {
      "mode": "right",
      "k": "RCA",
      "o": "AM",
      "min": 0.9005690134745175
    },
    {
      "mode": "co",
      "k": "RCA",
      "o": "AM",
      "min": 0.9005690134745175
    },
    {
      "mode": "left",
      "k": "RCA-left",
      "o": "Conus-left",
      "min": 1.2356966226303818
    },
    {
      "mode": "left",
      "k": "RCA-left",
      "o": "AM-left",
      "min": 1.2693983855577167
    },
    {
      "mode": "left",
      "k": "RCA-left",
      "o": "RVt1-left",
      "min": 2.4932644408694022
    }
  ]
}

Sampled clearance is not proof of myocardial containment or watertightness. Browser and clinical CAG review pending. Original source and older GLBs unchanged. This is a development teaching candidate only.
