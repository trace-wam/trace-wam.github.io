// Full active benchmark tables from the manuscript. Commented-out rows are excluded.
// Preserve reported aggregates and precision; missing results remain null.
window.TRACEWAM_RESULTS = {
  "plus": {
    "title": "LIBERO-Plus",
    "description": "Zero-shot transfer from LIBERO across seven perturbation types.",
    "columns": [
      "Camera",
      "Robot",
      "Language",
      "Light",
      "Background",
      "Noise",
      "Layout",
      "Average"
    ],
    "showPretraining": true,
    "rows": [
      {
        "name": "OpenVLA",
        "pretrained": true,
        "ours": false,
        "values": [
          0.8,
          3.5,
          23.0,
          8.1,
          34.8,
          15.2,
          28.5,
          15.6
        ]
      },
      {
        "name": "OpenVLA-OFT",
        "pretrained": true,
        "ours": false,
        "values": [
          56.4,
          31.9,
          79.5,
          88.7,
          93.3,
          75.8,
          74.2,
          69.6
        ]
      },
      {
        "name": "UniVLA",
        "pretrained": true,
        "ours": false,
        "values": [
          1.8,
          46.2,
          69.6,
          69.0,
          81.0,
          21.2,
          31.9,
          42.9
        ]
      },
      {
        "name": "π₀",
        "pretrained": true,
        "ours": false,
        "values": [
          13.8,
          6.0,
          58.8,
          85.0,
          81.4,
          79.0,
          68.8,
          53.6
        ]
      },
      {
        "name": "π₀-FAST",
        "pretrained": true,
        "ours": false,
        "values": [
          65.1,
          21.6,
          61.0,
          73.2,
          73.2,
          74.4,
          68.8,
          61.6
        ]
      },
      {
        "name": "Fast-WAM",
        "pretrained": false,
        "ours": false,
        "values": [
          40.0,
          68.5,
          65.6,
          89.8,
          66.9,
          63.3,
          76.8,
          66.2
        ]
      },
      {
        "name": "Joint-WAM",
        "pretrained": false,
        "ours": false,
        "values": [
          59.4,
          78.3,
          92.7,
          95.7,
          65.2,
          75.6,
          84.5,
          78.7
        ]
      },
      {
        "name": "ImageWAM",
        "pretrained": false,
        "ours": false,
        "values": [
          80.8,
          50.3,
          91.4,
          98.1,
          85.5,
          93.8,
          80.5,
          83.1
        ]
      },
      {
        "name": "GIFT-WAM-Fast",
        "pretrained": false,
        "ours": false,
        "values": [
          37.4,
          75.3,
          79.5,
          94.5,
          70.3,
          78.7,
          78.8,
          72.6
        ]
      },
      {
        "name": "4D-WAM",
        "pretrained": false,
        "ours": false,
        "values": [
          45.15,
          64.26,
          90.63,
          94.29,
          57.71,
          69.08,
          79.21,
          71.01
        ]
      },
      {
        "name": "LAWA",
        "pretrained": false,
        "ours": false,
        "values": [
          69.2,
          66.7,
          62.8,
          96.2,
          64.5,
          85.5,
          78.6,
          74.4
        ]
      },
      {
        "name": "Trace-WAM (Ours)",
        "pretrained": false,
        "ours": true,
        "values": [
          66.0,
          87.4,
          91.9,
          97.2,
          76.1,
          88.6,
          85.7,
          84.5
        ]
      }
    ],
    "source": "Success rate (%). P.T. = additional robotic pretraining. — = not reported. Best in bold; second best underlined."
  },
  "libero": {
    "title": "LIBERO",
    "description": "Success rates across spatial, object, goal, and long-horizon task suites.",
    "columns": [
      "Spatial",
      "Object",
      "Goal",
      "Long",
      "Average"
    ],
    "showPretraining": true,
    "rows": [
      {
        "name": "OpenVLA",
        "pretrained": true,
        "ours": false,
        "values": [
          84.7,
          88.4,
          79.2,
          53.7,
          76.5
        ]
      },
      {
        "name": "OpenVLA-OFT",
        "pretrained": true,
        "ours": false,
        "values": [
          97.6,
          98.4,
          97.9,
          94.5,
          97.1
        ]
      },
      {
        "name": "UniVLA",
        "pretrained": true,
        "ours": false,
        "values": [
          96.5,
          96.8,
          95.6,
          92.0,
          95.2
        ]
      },
      {
        "name": "π₀",
        "pretrained": true,
        "ours": false,
        "values": [
          96.8,
          98.8,
          95.8,
          85.2,
          94.2
        ]
      },
      {
        "name": "π₀-FAST",
        "pretrained": true,
        "ours": false,
        "values": [
          96.4,
          96.8,
          88.6,
          60.2,
          85.5
        ]
      },
      {
        "name": "π₀.₅",
        "pretrained": true,
        "ours": false,
        "values": [
          98.8,
          98.2,
          98.0,
          92.4,
          96.9
        ]
      },
      {
        "name": "LingBot-VA",
        "pretrained": true,
        "ours": false,
        "values": [
          98.5,
          99.6,
          97.2,
          98.5,
          98.5
        ]
      },
      {
        "name": "Motus",
        "pretrained": true,
        "ours": false,
        "values": [
          96.8,
          99.8,
          96.6,
          97.6,
          97.7
        ]
      },
      {
        "name": "LaWAM",
        "pretrained": true,
        "ours": false,
        "values": [
          99.0,
          96.0,
          97.2,
          93.4,
          96.4
        ]
      },
      {
        "name": "IDM-WAM",
        "pretrained": false,
        "ours": false,
        "values": [
          98.6,
          99.4,
          98.4,
          96.4,
          98.2
        ]
      },
      {
        "name": "Fast-WAM",
        "pretrained": false,
        "ours": false,
        "values": [
          97.2,
          100.0,
          97.0,
          95.2,
          97.6
        ]
      },
      {
        "name": "Joint-WAM",
        "pretrained": false,
        "ours": false,
        "values": [
          99.6,
          99.4,
          98.2,
          96.8,
          98.5
        ]
      },
      {
        "name": "ImageWAM",
        "pretrained": false,
        "ours": false,
        "values": [
          97.2,
          99.2,
          98.8,
          98.4,
          98.4
        ]
      },
      {
        "name": "GIFT-WAM-Fast",
        "pretrained": false,
        "ours": false,
        "values": [
          97.8,
          99.6,
          98.6,
          94.8,
          97.7
        ]
      },
      {
        "name": "GeoSem-WAM",
        "pretrained": false,
        "ours": false,
        "values": [
          99.0,
          100.0,
          98.2,
          97.0,
          98.6
        ]
      },
      {
        "name": "Trace-WAM (Ours)",
        "pretrained": false,
        "ours": true,
        "values": [
          98.2,
          99.8,
          99.2,
          97.6,
          98.7
        ]
      }
    ],
    "source": "Success rate (%). P.T. = additional robotic pretraining. — = not reported. Best in bold; second best underlined."
  },
  "gr1": {
    "title": "RoboCasa-GR1",
    "description": "In-distribution evaluation and few-shot generalization under distribution shifts.",
    "columns": [
      "Few-shot",
      "Full data",
      "Appearance",
      "Combinations",
      "Object types",
      "Average"
    ],
    "showPretraining": true,
    "rows": [
      {
        "name": "GR00T N1.6",
        "pretrained": true,
        "ours": false,
        "values": [
          null,
          47.6,
          null,
          null,
          null,
          null
        ]
      },
      {
        "name": "StarVLA-OFT",
        "pretrained": false,
        "ours": false,
        "values": [
          null,
          48.8,
          null,
          null,
          null,
          null
        ]
      },
      {
        "name": "StarVLA-α",
        "pretrained": false,
        "ours": false,
        "values": [
          null,
          53.8,
          null,
          null,
          null,
          null
        ]
      },
      {
        "name": "ABot-M0",
        "pretrained": true,
        "ours": false,
        "values": [
          null,
          58.3,
          null,
          null,
          null,
          null
        ]
      },
      {
        "name": "RLDX-1",
        "pretrained": true,
        "ours": false,
        "values": [
          null,
          58.7,
          null,
          null,
          null,
          null
        ]
      },
      {
        "name": "JoyAI-RA",
        "pretrained": true,
        "ours": false,
        "values": [
          null,
          63.2,
          null,
          null,
          null,
          null
        ]
      },
      {
        "name": "DIAL",
        "pretrained": false,
        "ours": false,
        "values": [
          58.3,
          70.2,
          50.7,
          53.0,
          34.8,
          46.2
        ]
      },
      {
        "name": "Being-H0.7",
        "pretrained": true,
        "ours": false,
        "values": [
          null,
          49.2,
          null,
          null,
          null,
          null
        ]
      },
      {
        "name": "DiT4DiT",
        "pretrained": true,
        "ours": false,
        "values": [
          null,
          50.8,
          null,
          null,
          null,
          null
        ]
      },
      {
        "name": "LDA-1B",
        "pretrained": true,
        "ours": false,
        "values": [
          null,
          55.4,
          null,
          null,
          null,
          null
        ]
      },
      {
        "name": "LAWA w/ ego",
        "pretrained": true,
        "ours": false,
        "values": [
          65.6,
          80.8,
          null,
          null,
          null,
          null
        ]
      },
      {
        "name": "LAWA w/o ego",
        "pretrained": false,
        "ours": false,
        "values": [
          59.7,
          76.3,
          null,
          null,
          null,
          null
        ]
      },
      {
        "name": "Fast-WAM",
        "pretrained": false,
        "ours": false,
        "values": [
          44.8,
          74.6,
          45.0,
          45.7,
          36.3,
          42.3
        ]
      },
      {
        "name": "Joint-WAM",
        "pretrained": false,
        "ours": false,
        "values": [
          54.8,
          78.3,
          51.7,
          55.0,
          43.4,
          50.0
        ]
      },
      {
        "name": "Trace-WAM (Ours)",
        "pretrained": false,
        "ours": true,
        "values": [
          63.6,
          80.3,
          59.3,
          63.7,
          52.7,
          58.6
        ]
      }
    ],
    "source": "Success rate (%). P.T. = additional robotic pretraining. — = not reported. Best in bold; second best underlined. Few-shot uses 10% of demonstrations. DIAL is trained without human data.",
    "groups": [
      {
        "label": "In-distribution",
        "span": 2
      },
      {
        "label": "Few-shot OOD",
        "span": 4
      }
    ]
  }
};
