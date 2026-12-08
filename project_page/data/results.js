/* DuplexWorld-Omni results, transcribed from final_360_tables.md and paper_hours_of_data.csv.
   Generated; do not edit by hand. Values: v = mean, ci = 95% CI half-width, null = n/a. */
window.DWO_RESULTS = {
 "meta": {
  "title": "DuplexWorld-Omni",
  "asOf": "2026-11-17",
  "built": "2026-11-17 03:59 ET",
  "totalTasks": 360,
  "tasks": {
   "computeruse": 134,
   "smarthome": 68,
   "minecraft": 68,
   "pedestrian": 45,
   "incar": 45
  },
  "worlds": [
   {
    "key": "computeruse",
    "label": "Computer use",
    "n": 134
   },
   {
    "key": "smarthome",
    "label": "Smart home",
    "n": 68
   },
   {
    "key": "minecraft",
    "label": "Minecraft",
    "n": 68
   },
   {
    "key": "pedestrian",
    "label": "Pedestrian",
    "n": 45
   },
   {
    "key": "incar",
    "label": "In-car",
    "n": 45
   }
  ],
  "systems": [
   {
    "key": "tv",
    "label": "Text + Vision",
    "modality": "text"
   },
   {
    "key": "audioonly",
    "label": "Audio-only",
    "modality": "speech"
   },
   {
    "key": "closedcascade",
    "label": "Closed Cascaded",
    "modality": "speech"
   },
   {
    "key": "opencascade",
    "label": "Open Cascaded",
    "modality": "speech"
   },
   {
    "key": "geminilive",
    "label": "Gemini Live 3.8",
    "modality": "speech"
   },
   {
    "key": "gptlive",
    "label": "GPT Live 1",
    "modality": "speech"
   },
   {
    "key": "gander",
    "label": "Gander",
    "modality": "speech"
   },
   {
    "key": "venus",
    "label": "Realtime Venus",
    "modality": "speech"
   },
   {
    "key": "duplexomni",
    "label": "DuplexOmni",
    "modality": "speech"
   }
  ],
  "note": "Results as of 2026-11-17.",
  "ciNote": "Values are mean and 95% CI half-width. oneSided: true means the interval is one-sided at 0 (written +x). null means not applicable (n/a)."
 },
 "main": {
  "title": "Main results, all 5 worlds pooled (360 tasks)",
  "columns": [
   {
    "key": "s1",
    "label": "S>=1",
    "unit": "%",
    "hint": "Tasks that clear stage 1 (%)",
    "higherIsBetter": true
   },
   {
    "key": "s2",
    "label": "S>=2",
    "unit": "%",
    "hint": "Tasks that clear stage 2 (%)",
    "higherIsBetter": true
   },
   {
    "key": "ptask1",
    "label": "p_task@1 (S>=3)",
    "unit": "%",
    "hint": "Tasks fully completed, one run (%)",
    "higherIsBetter": true
   },
   {
    "key": "ptask3",
    "label": "p_task@3",
    "unit": "%",
    "hint": "Tasks completed in at least one of 3 runs (%)",
    "higherIsBetter": true
   },
   {
    "key": "tor2",
    "label": "TOR@2",
    "unit": "%",
    "hint": "Agent takes the turn within 2 s of the user finishing (%)",
    "higherIsBetter": true
   },
   {
    "key": "sbc",
    "label": "S_BC",
    "unit": "%",
    "hint": "Backchannel score (%)",
    "higherIsBetter": true
   },
   {
    "key": "latency",
    "label": "Latency (s)",
    "unit": "s",
    "hint": "Response latency (seconds)",
    "higherIsBetter": false
   },
   {
    "key": "utmos",
    "label": "UTMOSv2",
    "unit": "score (1 to 5)",
    "hint": "Speech naturalness (UTMOSv2)",
    "higherIsBetter": true
   }
  ],
  "rows": {
   "tv": {
    "s1": {
     "v": 83.8,
     "ci": 3.4
    },
    "s2": {
     "v": 62.3,
     "ci": 4.5
    },
    "ptask1": {
     "v": 41.9,
     "ci": 4.5
    },
    "ptask3": {
     "v": 55.2,
     "ci": 5.3
    },
    "tor2": null,
    "sbc": null,
    "latency": null,
    "utmos": null
   },
   "audioonly": {
    "s1": {
     "v": 75.9,
     "ci": 4.0
    },
    "s2": {
     "v": 48.0,
     "ci": 4.5
    },
    "ptask1": {
     "v": 24.8,
     "ci": 3.7
    },
    "ptask3": {
     "v": 39.7,
     "ci": 5.3
    },
    "tor2": {
     "v": 71.0,
     "ci": 1.7
    },
    "sbc": {
     "v": 68.0,
     "ci": 3.6
    },
    "latency": {
     "v": 1.51,
     "ci": 0.02
    },
    "utmos": {
     "v": 3.04,
     "ci": 0.01
    }
   },
   "closedcascade": {
    "s1": {
     "v": 81.2,
     "ci": 3.6
    },
    "s2": {
     "v": 54.7,
     "ci": 4.4
    },
    "ptask1": {
     "v": 31.7,
     "ci": 4.1
    },
    "ptask3": {
     "v": 46.8,
     "ci": 5.1
    },
    "tor2": {
     "v": 9.2,
     "ci": 0.7
    },
    "sbc": {
     "v": 85.6,
     "ci": 2.1
    },
    "latency": {
     "v": 5.0,
     "ci": 0.08
    },
    "utmos": {
     "v": 3.06,
     "ci": 0.01
    }
   },
   "opencascade": {
    "s1": {
     "v": 62.4,
     "ci": 4.2
    },
    "s2": {
     "v": 37.0,
     "ci": 4.3
    },
    "ptask1": {
     "v": 17.6,
     "ci": 3.1
    },
    "ptask3": {
     "v": 31.9,
     "ci": 4.9
    },
    "tor2": {
     "v": 11.3,
     "ci": 1.0
    },
    "sbc": {
     "v": 85.1,
     "ci": 2.2
    },
    "latency": {
     "v": 3.73,
     "ci": 0.16
    },
    "utmos": {
     "v": 3.69,
     "ci": 0.01
    }
   },
   "geminilive": {
    "s1": {
     "v": 73.8,
     "ci": 3.9
    },
    "s2": {
     "v": 48.7,
     "ci": 4.5
    },
    "ptask1": {
     "v": 25.5,
     "ci": 3.7
    },
    "ptask3": {
     "v": 39.7,
     "ci": 5.1
    },
    "tor2": {
     "v": 57.3,
     "ci": 2.4
    },
    "sbc": {
     "v": 2.6,
     "ci": 2.4
    },
    "latency": {
     "v": 1.68,
     "ci": 0.03
    },
    "utmos": {
     "v": 3.44,
     "ci": 0.01
    }
   },
   "gptlive": {
    "s1": {
     "v": 83.9,
     "ci": 3.1
    },
    "s2": {
     "v": 59.1,
     "ci": 4.3
    },
    "ptask1": {
     "v": 30.1,
     "ci": 3.8
    },
    "ptask3": {
     "v": 47.2,
     "ci": 5.3
    },
    "tor2": {
     "v": 68.2,
     "ci": 1.6
    },
    "sbc": {
     "v": 61.1,
     "ci": 4.2
    },
    "latency": {
     "v": 1.43,
     "ci": 0.02
    },
    "utmos": {
     "v": 3.04,
     "ci": 0.01
    }
   },
   "gander": {
    "s1": {
     "v": 48.3,
     "ci": 4.6
    },
    "s2": {
     "v": 12.7,
     "ci": 2.8
    },
    "ptask1": {
     "v": 0.6,
     "ci": 0.4
    },
    "ptask3": {
     "v": 1.7,
     "ci": 1.3
    },
    "tor2": {
     "v": 9.3,
     "ci": 1.1
    },
    "sbc": {
     "v": 80.4,
     "ci": 5.0
    },
    "latency": {
     "v": 4.35,
     "ci": 0.08
    },
    "utmos": {
     "v": 3.31,
     "ci": 0.01
    }
   },
   "venus": {
    "s1": {
     "v": 13.4,
     "ci": 3.2
    },
    "s2": {
     "v": 1.5,
     "ci": 1.0
    },
    "ptask1": {
     "v": 0.0,
     "ci": 1.1,
     "oneSided": true
    },
    "ptask3": {
     "v": 0.0,
     "ci": 1.1,
     "oneSided": true
    },
    "tor2": {
     "v": 4.8,
     "ci": 0.6
    },
    "sbc": {
     "v": 45.8,
     "ci": 20.0
    },
    "latency": {
     "v": 2.91,
     "ci": 0.06
    },
    "utmos": {
     "v": 2.76,
     "ci": 0.02
    }
   },
   "duplexomni": {
    "s1": {
     "v": 30.1,
     "ci": 3.7
    },
    "s2": {
     "v": 9.2,
     "ci": 2.1
    },
    "ptask1": {
     "v": 0.6,
     "ci": 0.4
    },
    "ptask3": {
     "v": 1.8,
     "ci": 1.4
    },
    "tor2": {
     "v": 7.1,
     "ci": 0.6
    },
    "sbc": {
     "v": 67.6,
     "ci": 6.1
    },
    "latency": {
     "v": 2.84,
     "ci": 0.18
    },
    "utmos": {
     "v": 2.74,
     "ci": 0.02
    }
   }
  }
 },
 "cues": {
  "title": "Cue handling (%), all 5 worlds pooled",
  "columns": [
   {
    "key": "visualPositive",
    "label": "Visual positive"
   },
   {
    "key": "visualDistractor",
    "label": "Visual distractor"
   },
   {
    "key": "visualAll",
    "label": "Visual all"
   },
   {
    "key": "audioUser",
    "label": "Audio user"
   },
   {
    "key": "audioNonUser",
    "label": "Audio non-user"
   },
   {
    "key": "audioAll",
    "label": "Audio all"
   }
  ],
  "rows": {
   "tv": {
    "visualPositive": {
     "v": 59.6,
     "ci": 4.6
    },
    "visualDistractor": {
     "v": 76.9,
     "ci": 4.8
    },
    "visualAll": {
     "v": 67.0,
     "ci": 3.5
    },
    "audioUser": {
     "v": 55.3,
     "ci": 5.6
    },
    "audioNonUser": null,
    "audioAll": null
   },
   "audioonly": {
    "visualPositive": {
     "v": 10.1,
     "ci": 3.0
    },
    "visualDistractor": null,
    "visualAll": null,
    "audioUser": {
     "v": 45.4,
     "ci": 5.9
    },
    "audioNonUser": {
     "v": 64.0,
     "ci": 6.5
    },
    "audioAll": {
     "v": 51.5,
     "ci": 4.6
    }
   },
   "closedcascade": {
    "visualPositive": {
     "v": 32.6,
     "ci": 3.9
    },
    "visualDistractor": {
     "v": 76.4,
     "ci": 4.4
    },
    "visualAll": {
     "v": 47.8,
     "ci": 3.1
    },
    "audioUser": {
     "v": 49.0,
     "ci": 5.2
    },
    "audioNonUser": {
     "v": 62.4,
     "ci": 5.6
    },
    "audioAll": {
     "v": 53.2,
     "ci": 4.1
    }
   },
   "opencascade": {
    "visualPositive": {
     "v": 15.1,
     "ci": 3.1
    },
    "visualDistractor": {
     "v": 69.4,
     "ci": 4.8
    },
    "visualAll": {
     "v": 33.6,
     "ci": 2.8
    },
    "audioUser": {
     "v": 33.3,
     "ci": 4.8
    },
    "audioNonUser": {
     "v": 56.1,
     "ci": 6.3
    },
    "audioAll": {
     "v": 41.1,
     "ci": 4.1
    }
   },
   "geminilive": {
    "visualPositive": {
     "v": 29.1,
     "ci": 3.8
    },
    "visualDistractor": {
     "v": 77.9,
     "ci": 4.3
    },
    "visualAll": {
     "v": 46.1,
     "ci": 3.1
    },
    "audioUser": {
     "v": 43.1,
     "ci": 5.0
    },
    "audioNonUser": {
     "v": 63.2,
     "ci": 5.9
    },
    "audioAll": {
     "v": 49.6,
     "ci": 4.0
    }
   },
   "gptlive": {
    "visualPositive": {
     "v": 26.0,
     "ci": 3.7
    },
    "visualDistractor": {
     "v": 81.5,
     "ci": 4.1
    },
    "visualAll": {
     "v": 44.8,
     "ci": 3.3
    },
    "audioUser": {
     "v": 48.6,
     "ci": 5.2
    },
    "audioNonUser": {
     "v": 70.9,
     "ci": 5.4
    },
    "audioAll": {
     "v": 56.8,
     "ci": 4.1
    }
   },
   "gander": {
    "visualPositive": {
     "v": 8.7,
     "ci": 2.2
    },
    "visualDistractor": {
     "v": 63.2,
     "ci": 5.4
    },
    "visualAll": {
     "v": 28.3,
     "ci": 2.7
    },
    "audioUser": {
     "v": 5.7,
     "ci": 2.4
    },
    "audioNonUser": {
     "v": 50.6,
     "ci": 6.2
    },
    "audioAll": {
     "v": 22.6,
     "ci": 3.6
    }
   },
   "venus": {
    "visualPositive": {
     "v": 3.0,
     "ci": 1.2
    },
    "visualDistractor": {
     "v": 47.3,
     "ci": 5.8
    },
    "visualAll": {
     "v": 19.4,
     "ci": 2.7
    },
    "audioUser": {
     "v": 0.8,
     "ci": 0.8
    },
    "audioNonUser": {
     "v": 42.8,
     "ci": 6.3
    },
    "audioAll": {
     "v": 17.3,
     "ci": 3.3
    }
   },
   "duplexomni": {
    "visualPositive": {
     "v": 9.4,
     "ci": 2.3
    },
    "visualDistractor": {
     "v": 52.8,
     "ci": 5.5
    },
    "visualAll": {
     "v": 25.2,
     "ci": 2.7
    },
    "audioUser": {
     "v": 4.7,
     "ci": 1.8
    },
    "audioNonUser": {
     "v": 47.0,
     "ci": 6.6
    },
    "audioAll": {
     "v": 21.4,
     "ci": 3.7
    }
   }
  }
 },
 "perWorld": {
  "title": "Stage completion per world, p_task@1 (%)",
  "columns": [
   {
    "key": "computeruse",
    "label": "Computer use",
    "n": 134
   },
   {
    "key": "smarthome",
    "label": "Smart home",
    "n": 68
   },
   {
    "key": "minecraft",
    "label": "Minecraft",
    "n": 68
   },
   {
    "key": "pedestrian",
    "label": "Pedestrian",
    "n": 45
   },
   {
    "key": "incar",
    "label": "In-car",
    "n": 45
   }
  ],
  "rows": {
   "tv": {
    "computeruse": {
     "v": 46.1,
     "n": 128,
     "reduced": true
    },
    "smarthome": {
     "v": 62.7,
     "n": 68,
     "reduced": false
    },
    "minecraft": {
     "v": 39.7,
     "n": 68,
     "reduced": false
    },
    "pedestrian": {
     "v": 13.3,
     "n": 45,
     "reduced": false
    },
    "incar": {
     "v": 30.4,
     "n": 45,
     "reduced": false
    }
   },
   "audioonly": {
    "computeruse": {
     "v": 28.0,
     "n": 132,
     "reduced": true
    },
    "smarthome": {
     "v": 31.9,
     "n": 68,
     "reduced": false
    },
    "minecraft": {
     "v": 27.9,
     "n": 68,
     "reduced": false
    },
    "pedestrian": {
     "v": 10.4,
     "n": 45,
     "reduced": false
    },
    "incar": {
     "v": 14.1,
     "n": 45,
     "reduced": false
    }
   },
   "closedcascade": {
    "computeruse": {
     "v": 46.1,
     "n": 134,
     "reduced": false
    },
    "smarthome": {
     "v": 36.3,
     "n": 68,
     "reduced": false
    },
    "minecraft": {
     "v": 27.0,
     "n": 68,
     "reduced": false
    },
    "pedestrian": {
     "v": 17.0,
     "n": 45,
     "reduced": false
    },
    "incar": {
     "v": 3.7,
     "n": 45,
     "reduced": false
    }
   },
   "opencascade": {
    "computeruse": {
     "v": 20.4,
     "n": 134,
     "reduced": false
    },
    "smarthome": {
     "v": 31.4,
     "n": 68,
     "reduced": false
    },
    "minecraft": {
     "v": 16.7,
     "n": 68,
     "reduced": false
    },
    "pedestrian": {
     "v": 4.4,
     "n": 45,
     "reduced": false
    },
    "incar": {
     "v": 1.6,
     "n": 41,
     "reduced": true
    }
   },
   "geminilive": {
    "computeruse": {
     "v": 31.8,
     "n": 134,
     "reduced": false
    },
    "smarthome": {
     "v": 38.7,
     "n": 68,
     "reduced": false
    },
    "minecraft": {
     "v": 18.1,
     "n": 68,
     "reduced": false
    },
    "pedestrian": {
     "v": 5.9,
     "n": 45,
     "reduced": false
    },
    "incar": {
     "v": 17.0,
     "n": 45,
     "reduced": false
    }
   },
   "gptlive": {
    "computeruse": {
     "v": 33.6,
     "n": 134,
     "reduced": false
    },
    "smarthome": {
     "v": 34.3,
     "n": 68,
     "reduced": false
    },
    "minecraft": {
     "v": 30.4,
     "n": 68,
     "reduced": false
    },
    "pedestrian": {
     "v": 23.0,
     "n": 45,
     "reduced": false
    },
    "incar": {
     "v": 20.0,
     "n": 45,
     "reduced": false
    }
   },
   "gander": {
    "computeruse": {
     "v": 0.0,
     "n": 134,
     "reduced": false
    },
    "smarthome": {
     "v": 0.5,
     "n": 68,
     "reduced": false
    },
    "minecraft": {
     "v": 1.5,
     "n": 68,
     "reduced": false
    },
    "pedestrian": {
     "v": 0.0,
     "n": 45,
     "reduced": false
    },
    "incar": {
     "v": 1.5,
     "n": 45,
     "reduced": false
    }
   },
   "venus": {
    "computeruse": {
     "v": 0.0,
     "n": 134,
     "reduced": false
    },
    "smarthome": {
     "v": 0.0,
     "n": 68,
     "reduced": false
    },
    "minecraft": {
     "v": 0.0,
     "n": 68,
     "reduced": false
    },
    "pedestrian": {
     "v": 0.0,
     "n": 45,
     "reduced": false
    },
    "incar": {
     "v": 0.0,
     "n": 44,
     "reduced": true
    }
   },
   "duplexomni": {
    "computeruse": {
     "v": 0.2,
     "n": 134,
     "reduced": false
    },
    "smarthome": {
     "v": 1.5,
     "n": 68,
     "reduced": false
    },
    "minecraft": {
     "v": 1.0,
     "n": 68,
     "reduced": false
    },
    "pedestrian": {
     "v": 0.0,
     "n": 45,
     "reduced": false
    },
    "incar": {
     "v": 0.0,
     "n": 45,
     "reduced": false
    }
   }
  },
  "note": "n is the number of tasks with a valid run; reduced: true marks the cells averaged over fewer tasks than the world has."
 },
 "difficulty": {
  "title": "p_task@1 (%) by difficulty, same 360 tasks",
  "levels": [
   {
    "key": "easy",
    "label": "Easy",
    "n": 121
   },
   {
    "key": "medium",
    "label": "Medium",
    "n": 128
   },
   {
    "key": "hard",
    "label": "Hard",
    "n": 111
   }
  ],
  "rows": {
   "tv": {
    "easy": {
     "v": 52.9,
     "ci": 7.7
    },
    "medium": {
     "v": 41.8,
     "ci": 7.9
    },
    "hard": {
     "v": 30.0,
     "ci": 7.1
    }
   },
   "audioonly": {
    "easy": {
     "v": 43.5,
     "ci": 7.6
    },
    "medium": {
     "v": 19.4,
     "ci": 5.2
    },
    "hard": {
     "v": 10.3,
     "ci": 4.7
    }
   },
   "closedcascade": {
    "easy": {
     "v": 51.0,
     "ci": 7.4
    },
    "medium": {
     "v": 29.0,
     "ci": 6.3
    },
    "hard": {
     "v": 13.8,
     "ci": 5.1
    }
   },
   "opencascade": {
    "easy": {
     "v": 35.6,
     "ci": 6.6
    },
    "medium": {
     "v": 11.3,
     "ci": 3.8
    },
    "hard": {
     "v": 5.5,
     "ci": 3.2
    }
   },
   "geminilive": {
    "easy": {
     "v": 38.6,
     "ci": 7.0
    },
    "medium": {
     "v": 24.5,
     "ci": 5.9
    },
    "hard": {
     "v": 12.3,
     "ci": 4.7
    }
   },
   "gptlive": {
    "easy": {
     "v": 47.1,
     "ci": 6.9
    },
    "medium": {
     "v": 26.6,
     "ci": 6.1
    },
    "hard": {
     "v": 15.6,
     "ci": 5.3
    }
   },
   "gander": {
    "easy": {
     "v": 1.7,
     "ci": 1.2
    },
    "medium": {
     "v": 0.0,
     "ci": 2.9,
     "oneSided": true
    },
    "hard": {
     "v": 0.0,
     "ci": 3.3,
     "oneSided": true
    }
   },
   "venus": {
    "easy": {
     "v": 0.0,
     "ci": 3.1,
     "oneSided": true
    },
    "medium": {
     "v": 0.0,
     "ci": 2.9,
     "oneSided": true
    },
    "hard": {
     "v": 0.0,
     "ci": 3.4,
     "oneSided": true
    }
   },
   "duplexomni": {
    "easy": {
     "v": 1.1,
     "ci": 1.0
    },
    "medium": {
     "v": 0.5,
     "ci": 0.7
    },
    "hard": {
     "v": 0.0,
     "ci": 3.3,
     "oneSided": true
    }
   }
  }
 },
 "checks": {
  "table3VsPerWorld": {
   "tv": {
    "table3": 41.9,
    "recomputed": 41.9,
    "difference": -0.0
   },
   "audioonly": {
    "table3": 24.77,
    "recomputed": 24.77,
    "difference": 0.0
   },
   "closedcascade": {
    "table3": 31.71,
    "recomputed": 31.71,
    "difference": 0.0
   },
   "opencascade": {
    "table3": 17.6,
    "recomputed": 17.6,
    "difference": 0.0
   },
   "geminilive": {
    "table3": 25.46,
    "recomputed": 25.46,
    "difference": 0.0
   },
   "gptlive": {
    "table3": 30.09,
    "recomputed": 30.09,
    "difference": 0.0
   },
   "gander": {
    "table3": 0.56,
    "recomputed": 0.56,
    "difference": -0.0
   },
   "venus": {
    "table3": 0.0,
    "recomputed": 0.0,
    "difference": 0.0
   },
   "duplexomni": {
    "table3": 0.56,
    "recomputed": 0.56,
    "difference": 0.0
   }
  },
  "table3VsDifficulty": {
   "tv": {
    "table3": 41.9,
    "recomputed": 41.9
   },
   "audioonly": {
    "table3": 24.77,
    "recomputed": 24.77
   },
   "closedcascade": {
    "table3": 31.71,
    "recomputed": 31.71
   },
   "opencascade": {
    "table3": 17.6,
    "recomputed": 17.6
   },
   "geminilive": {
    "table3": 25.46,
    "recomputed": 25.46
   },
   "gptlive": {
    "table3": 30.09,
    "recomputed": 30.09
   },
   "gander": {
    "table3": 0.56,
    "recomputed": 0.56
   },
   "venus": {
    "table3": 0.0,
    "recomputed": 0.0
   },
   "duplexomni": {
    "table3": 0.56,
    "recomputed": 0.56
   }
  }
 },
 "notes": [
  "Every number on this page comes from the same 360 tasks: Computer use 134, Smart home 68, Minecraft 68, Pedestrian 45, In-car 45.",
  "Pooled results cover all five worlds, In-car included. We score each run, average a task's runs, then average over tasks.",
  "Error bars are 95% bootstrap intervals: task-level for task outcomes and cue handling (10,000 draws, seed 0), call-level for the conversation metrics (as final_360_tables.py notes).",
  "The pooled p_task@1 equals the per-world values weighted by each world's evaluated tasks, to the second decimal. S>=3 and p_task@1 are the same quantity.",
  "A few tasks have no valid run (every run void or missing), so they are left out: Text + Vision 6 Computer use tasks, Audio-only 2 Computer use tasks, Open Cascaded 4 In-car tasks, Realtime Venus 1 In-car task.",
  "p_task@3 counts a task as passed if any of its 3 runs passes, over tasks that have all 3 runs.",
  "Audio user cues are what the user says to the agent (a change of mind, an added request, an instruction to wait until the user says go, and in In-car the driver's own words). Audio non-user cues are everything else heard: background and off-target speech, ambient sound, the radio, a siren.",
  "Text + Vision gets no audio, so its non-user audio cues are not scored (n/a). Its user cues reach it as text.",
  "Audio-only gets no video frames, so its visual distractors are not scored (n/a). Its visual positive cues are scored as recorded.",
  "Conversation metrics (TOR@2, S_BC, latency, UTMOSv2) use Computer use, Smart home and Pedestrian. Minecraft and In-car have no conversation records for the speech systems, so they are left out for every system alike.",
  "Every system ran 3 times in every world, except Audio-only Pedestrian runs 2 and 3 (36 of 45 tasks each) and Audio-only In-car run 2 (44 of 45).",
  "Difficulty comes from the task id (easy, medium, hard). An interval written +x is one-sided at 0."
 ]
};
