# Posterolateral supply refinement — 0.3.0-alpha.11

Evidence: SCCT 2026 Table 1 and section 2.2.1 https://doi.org/10.1016/j.jcct.2026.08.014 ; CCTA pictorial review 2024 Figure 6 https://pmc.ncbi.nlm.nih.gov/articles/PMC11242126/ ; peri-crux anatomy https://pmc.ncbi.nlm.nih.gov/articles/PMC6462694/ . SCCT defines L-PLB by inferolateral LV course, not a specific takeoff angle. Co-dominant model uses invasive PDA/PLB convention. Original CCTA cohort curves retained in centerlines.json and lumen-model.json; historic L-PLB in dominance-model remains inactive.

Left: preserve LCX-left and L-PDA-left from alpha.9; move L-PLB ostium to LCX-left sample 48, toward inferior surface. Cubic independent synthetic branch toward [27,-32,-13] chosen relative to existing PDA/R-PLB/OM2 proxies and approximate fitted LV/V-wall reference; controls recorded. Co: separate LCX-co and OM clones identical centerline to original; continue from source LCX endpoint into L-PLB-co, avoiding old 5.13-unit stub. Illustrative co distal radius .70 at junction matches branch .70 and shared mesh ring; left side branch .72 to .25. No fixed normal angle claimed. Fitted heart has RMS 11.475683481354347 units, max 20.308733929748968; nearest vertex distances are weak plausibility measures, cannot prove location on epicardium or identify real groove. No same-patient surface/arteries or matched CAG, no actual WebGL/Safari. Right R-PLB audited, retained. Ramus independent. Existing offline GLBs historical. Main untouched.

Numerical results: {
  "left": {
    "old": {
      "length": 36.0940796881684,
      "root": [
        16.36,
        -5.090000000000003,
        -35.639999999999986
      ],
      "tip": [
        35.75,
        -20.760000000000005,
        -12.329999999999998
      ],
      "parentArc": 58.56354302586016,
      "parentFraction": 0.5529535947914207,
      "angle": 22.95911274342968,
      "distances": [
        {
          "arc": 2,
          "nearestParent": 0.7323106632326706
        },
        {
          "arc": 5,
          "nearestParent": 1.4137584429110233
        },
        {
          "arc": 10,
          "nearestParent": 3.3614876701901495
        },
        {
          "arc": 15,
          "nearestParent": 7.1298988943055885
        },
        {
          "arc": 20,
          "nearestParent": 11.401062738907797
        }
      ],
      "meanWallVertexDistance": 3.1279787831108417,
      "maxWallVertexDistance": 4.202174957191869,
      "meanLVVertexDistance": 6.085847921260203,
      "meanRVVertexDistance": 41.06045039712447
    },
    "new": {
      "length": 24.165312304672394,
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
      "parentArc": 76.35389045282467,
      "parentFraction": 0.7209290288935627,
      "angle": 74.545649741472,
      "distances": [
        {
          "arc": 2,
          "nearestParent": 1.9302642961051928
        },
        {
          "arc": 5,
          "nearestParent": 4.877321797442108
        },
        {
          "arc": 10,
          "nearestParent": 9.790685843172632
        },
        {
          "arc": 15,
          "nearestParent": 14.648834769986212
        },
        {
          "arc": 20,
          "nearestParent": 18.98643441051855
        }
      ],
      "meanWallVertexDistance": 2.5768574845522436,
      "maxWallVertexDistance": 4.025775543349349,
      "meanLVVertexDistance": 3.9768579586488446,
      "meanRVVertexDistance": 32.3212604429011
    }
  },
  "co": {
    "old": {
      "length": 36.0940796881684,
      "root": [
        16.36,
        -5.090000000000003,
        -35.639999999999986
      ],
      "tip": [
        35.75,
        -20.760000000000005,
        -12.329999999999998
      ],
      "parentArc": 58.56354302586016,
      "parentFraction": 0.919471974123691,
      "angle": 22.95911274342968,
      "distances": [
        {
          "arc": 2,
          "nearestParent": 0.7323106632326706
        },
        {
          "arc": 5,
          "nearestParent": 1.4137584429110233
        },
        {
          "arc": 10,
          "nearestParent": 5.157551498583579
        },
        {
          "arc": 15,
          "nearestParent": 9.981710772204947
        },
        {
          "arc": 20,
          "nearestParent": 14.786803626245291
        }
      ],
      "meanWallVertexDistance": 3.1279787831108417,
      "maxWallVertexDistance": 4.202174957191869,
      "meanLVVertexDistance": 6.085847921260203,
      "meanRVVertexDistance": 41.06045039712447
    },
    "new": {
      "length": 32.02957496175056,
      "root": [
        17.22,
        -9.540000000000006,
        -33.30000000000001
      ],
      "tip": [
        27,
        -32,
        -13
      ],
      "parentArc": 63.69258082246014,
      "parentFraction": 1,
      "angle": 5.830141406960971,
      "distances": [
        {
          "arc": 2,
          "nearestParent": 1.9992684014734838
        },
        {
          "arc": 5,
          "nearestParent": 4.995146383449046
        },
        {
          "arc": 10,
          "nearestParent": 9.986569519448263
        },
        {
          "arc": 15,
          "nearestParent": 14.980501899502224
        },
        {
          "arc": 20,
          "nearestParent": 19.97350458258224
        }
      ],
      "meanWallVertexDistance": 3.4423552073796935,
      "maxWallVertexDistance": 4.3580888012981,
      "meanLVVertexDistance": 4.600048931407592,
      "meanRVVertexDistance": 36.456417542076146
    }
  },
  "right": {
    "length": 45.75039780404496,
    "root": [
      -23.25,
      -30.870000000000005,
      -2.0600000000000023
    ],
    "tip": [
      14.489999999999995,
      -29.03,
      -15.39
    ],
    "parentArc": 96.81458759915284,
    "parentFraction": 1,
    "angle": 28.653631971295994,
    "distances": [
      {
        "arc": 2,
        "nearestParent": 1.9999999999999996
      },
      {
        "arc": 5,
        "nearestParent": 4.993444306136013
      },
      {
        "arc": 10,
        "nearestParent": 9.978714621525148
      },
      {
        "arc": 15,
        "nearestParent": 14.949090322832
      },
      {
        "arc": 20,
        "nearestParent": 19.777756933016295
      }
    ],
    "meanWallVertexDistance": 2.6594060049976043,
    "maxWallVertexDistance": 5.557011327762295,
    "meanLVVertexDistance": 7.343130646791604,
    "meanRVVertexDistance": 13.41027592156768
  }
}

Sampled clearance for L-PLB (nearest pair after exclusion of proximal 5 arc units): [{"mode":"left","k":"L-PLB-left","o":"LCX-left","clearance":1.3374240300484015},{"mode":"co","k":"L-PLB-co","o":"LCX-co","clearance":3.6372127417712723},{"mode":"co","k":"L-PLB-co","o":"OM2-co","clearance":21.8627278624003},{"mode":"left","k":"L-PLB-left","o":"L-PDA-left","clearance":26.094408184029636},{"mode":"co","k":"L-PLB-co","o":"R-PDA","clearance":26.104395743895566},{"mode":"left","k":"L-PLB-left","o":"PS1-left","clearance":26.761191242962855},{"mode":"left","k":"L-PLB-left","o":"PS2-left","clearance":28.653720574615637},{"mode":"left","k":"L-PLB-left","o":"OM2-left","clearance":28.986251763771605}]. Four orthographic projection checks recorded; not true angiogram validation.


Post-commit regression: index.html 354/354; en.html 354/354. Simulated DOM/Canvas and mesh-array checks, not real browser. Main remains 6a67e1bcbf32a04d495861e9f60cd8077441ccb5.
