/* DuplexWorld-Omni: all page copy.
   Numbers come only from final_360_tables.md (built 2026-11-17) and paper_hours_of_data.csv.
   House style: no em or en dashes, no double hyphen as punctuation. */
window.DWO_CONTENT = {
  meta: {
    title: "DuplexWorld-Omni",
    shortTitle: "DuplexWorld Omni",
    asOf: "Results as of 2026-11-17.",
    pageDescription: "A benchmark for real-time voice agents that see, hear and act while they talk."
  },

  title: "DuplexWorld-Omni",
  authors: "Aryan Vijay Bhosale, Kaousheik Jayakumar, Harshit Rajgarhia, Akhil Pothanapalli, Ramani Duraiswami, Abhishek Mukherji, Dinesh Manocha",

  links: [
    { label: "Paper", href: "https://arxiv.org/pdf/2612.14354" },
    { label: "arXiv", href: "https://arxiv.org/abs/2612.14354" },
    { label: "Code", href: "https://github.com/duplexworld/duplexworld-benchmark/tree/main/omni" },
    { label: "Dataset", href: "https://huggingface.co/datasets/CentificResearchLab/duplex-world-omni" },
    { label: "DuplexWorld (voice)", href: "https://duplexworld.github.io/" }
  ],

  abstract: [
    "Personal AI assistants must perceive and understand changes in their surroundings while interacting with them and simultaneously maintaining a conversation with the user. Existing benchmarks do not evaluate full-duplex audio-visual interaction in evolving environments where an assistant's actions shape subsequent events and task outcomes. We introduce DuplexWorld-Omni, a benchmark for real-time audio-visual full-duplex interaction comprising 360 three-stage tasks across five simulated environments: computer use, smart homes, Minecraft, pedestrian navigation and in-car assistance. Each task evaluates tool use across three stages and audio-visual perception through three cues that require agents to distinguish relevant events from distractors. We extend the τ²-bench framework with streaming video and interactive simulated environments to evaluate audio-visual perception and tool use during ongoing conversations. The strongest audio-visual speech system, a closed cascaded baseline, completes all three task stages in only 31.7%, handles 49.0% of user audio cues and only 32.6% of positive visual cues. Through extensive evaluation across 9 evaluated systems over 1,133 hours of live evaluation audio-visual data, we show that models struggle to perceive audio-visual cues and complete long-horizon tasks while maintaining full-duplex interaction."
  ],



  worlds: [
    {
      id: "computeruse",
      name: "Computer use",
      tasks: 134,
      blurb: "The agent works a real Ubuntu desktop through app tools: office work (Calc, Writer, Impress, Thunderbird, Chrome), coding (VS Code) or video and audio production (Shotcut, Audacity, GIMP, VLC, HandBrake). The user talks and points at the screen while it works.",
      builtFrom: "live virtual machines running real desktop apps."
    },
    {
      id: "smarthome",
      name: "Smart home",
      tasks: 68,
      blurb: "A 3D home full of devices the agent can control. It watches the rooms, hears the user, and switches things on request.",
      builtFrom: "a simulated 3D house with controllable devices."
    },
    {
      id: "minecraft",
      name: "Minecraft",
      tasks: 68,
      blurb: "The agent helps a player inside a live game. It sees the game view and guides the player as the world changes.",
      builtFrom: "a live Minecraft game session."
    },
    {
      id: "pedestrian",
      name: "Pedestrian",
      tasks: 45,
      blurb: "The user walks midtown Manhattan between 8th and 2nd Avenue and between 42nd and 49th Street, and the agent guides them stop by stop. Easy and medium tasks start and end between 6th and 3rd Avenue and between 43rd and 48th Street; hard tasks may also start or end as far west as Times Square.",
      builtFrom: "OpenStreetMap, NYC Open Data and USGS 3DEP elevation, rendered with three.js."
    },
    {
      id: "incar",
      name: "In-car",
      tasks: 45,
      blurb: "A driver is on the road in downtown San Francisco and on the Bay Bridge. The agent assists from the dashcam and the car screen.",
      builtFrom: "DataSF, OpenStreetMap and USGS 3DEP elevation, rendered with three.js."
    }
  ],

  metrics: {
    heading: "How we score",
    headline: {
      id: "p_task@1",
      name: "p_task@1",
      line: "Share of runs that pass all 3 stages of a task, averaged over tasks.",
      analogy: "A run passes only if it clears all 3 stages."
    },
    glossary: [
      { id: "stages", name: "Stages", line: "Every task has 3 stages, each checked on its own." },
      { id: "p_task@1", name: "p_task@1", line: "Share of runs that pass all 3 stages, averaged over tasks. Same as S≥3." },
      { id: "S>=k", name: "S≥k", line: "Share of runs that pass at least k of the 3 stages, averaged over tasks." },
      { id: "p_task@3", name: "p_task@3", line: "Share of tasks passed in at least one of 3 runs, over tasks that have all 3 runs." },
      { id: "cue", name: "Cue handling", line: "Share of cues of one class the agent handled correctly." },
      { id: "TOR@2", name: "TOR@2", line: "Share of user turn ends where the agent takes over within 2 seconds." },
      { id: "S_BC", name: "S_BC", line: "Share of user backchannels, like \"mm-hm\", the agent talks through without stopping." },
      { id: "latency", name: "Latency", line: "Median time from the user finishing to the agent replying, in seconds." },
      { id: "UTMOSv2", name: "UTMOSv2", line: "Predicted naturalness of the agent's speech, on a 1 to 5 scale." }
    ],
    protocol: "Each system ran every task 3 times, with two exceptions: Audio-only Pedestrian runs 2 and 3 cover 36 of 45 tasks, and Audio-only In-car run 2 covers 44 of 45. Tasks with no valid run are omitted for that system. Intervals are 95% bootstrap intervals."
  },

  sections: {
    results: {
      eyebrow: "Results",
      heading: "Results",
      lede: "Speech systems complete up to 31.7% of tasks (p_task@1).",
      takeaway: "Closed Cascaded (31.7%) and GPT Live 1 (30.1%) have the highest p_task@1 among the speech systems; their 95% intervals overlap. The text reference (41.9%) is above both."
    },
    perWorld: {
      eyebrow: "Per world",
      heading: "Success by world",
      takeaway: "Pedestrian and In-car have the lowest p_task@1 for most systems, and Smart home has the highest."
    },
    difficulty: {
      eyebrow: "Difficulty",
      heading: "Analysis: Difficulty",
      lede: "p_task@1 decreases from easy to hard tasks.",
      takeaway: "Every speech system with a non-zero score has a lower p_task@1 on hard than on easy tasks; GPT Live 1 falls from 47.1% to 15.6%."
    },
    cues: {
      eyebrow: "Cues",
      heading: "Analysis: Cues",
      lede: "The cascaded and commercial live systems act on user speech more often than on visual cues.",
      takeaway: "GPT Live 1 acts on 26.0% of visual positive cues but 48.6% of user speech cues, and ignores 81.5% of visual distractors."
    },
    conversation: {
      eyebrow: "Conversation",
      heading: "Conversation",
      lede: "Cascaded and open full-duplex systems rarely take the turn within 2 s.",
      takeaway: "Cascades (5.0 s and 3.7 s median latency) and the open full-duplex models (2.8 to 4.4 s) take the turn within 2 s on 5 to 11% of turns; the live models (1.4 to 1.7 s) do so on 57 to 71%."
    },
    skills: {
      eyebrow: "Skills",
      heading: "Skills",
      lede: "Stage pass rate by skill.",
      takeaway: "Stage pass rates are highest for World knowledge (88.3%) and lowest for Spatial reasoning (37.0%), averaged over the six systems with the highest p_task@1 (including the Text + Vision reference). Skills are not spread evenly over worlds, so skill and world effects are confounded."
    },
    examples: {
      eyebrow: "Examples",
      heading: "Qualitative examples",
      lede: "Pass and fail examples from each world.",
      takeaway: "Example frames from recorded calls: pass and fail examples from each world."
    }
  },

  extraTakeaways: [
    "Open full-duplex models almost never complete a task: 0.0 to 0.6% p_task@1.",
    "Every system that sees handles visual distractors more often than visual positives (by 17 to 56 points); because an inactive agent also passes distractors, this gap reflects inactivity as well as discrimination.",
    "Text + Vision acts on 59.6% of visual positive cues against 26.0% for GPT Live 1; Text + Vision receives frames as still images, so the difference may reflect how the stream is presented.",
    "Text + Vision reaches 13.3% on Pedestrian, its lowest world, against 23.0% for GPT Live 1.",
    "The cascades score high on S_BC partly because their turn detector ignores user speech shorter than 0.5 s while the agent is talking; Gemini Live 3.8 uses its own turn-taking and stops on almost every backchannel (S_BC 2.6%)."
  ],

  footnotes: {
    intervals: "Intervals are 95% bootstrap intervals: task-level for task success and cues (10,000 draws), call-level for the conversation metrics. A value of 0 is shown with a one-sided 95% upper bound, written +x.",
    pooling: "Overall results pool all five worlds. Each task's runs are averaged first, then tasks are averaged.",
    conversation: "Conversation metrics (TOR@2, S_BC, latency, UTMOSv2) use Computer use, Smart home and Pedestrian; Minecraft and In-car have no conversation records for the speech systems and are left out for every system alike.",
    na: "n/a means the metric does not apply: Text + Vision hears no audio, and Audio-only sees no frames. Audio-only has no frames; its visual positive rate (10.1%) is shown as recorded, and its visual distractors are not scored.",
    asOf: "Results as of 2026-11-17."
  },

  citation: {
    heading: "Citation",
    bibtex: "@misc{bhosale2026duplexworldomni,\n  title={DuplexWorld-Omni: Live Benchmarking of Full-Duplex Audio-Visual Agents on Everyday Tasks},\n  author={Bhosale, Aryan Vijay and Jayakumar, Kaousheik and Rajgarhia, Harshit and Pothanapalli, Akhil and Duraiswami, Ramani and Mukherji, Abhishek and Manocha, Dinesh},\n  year={2026},\n  eprint={2612.14354},\n  archivePrefix={arXiv},\n  primaryClass={cs.CV},\n  url={https://arxiv.org/abs/2612.14354}\n}"
  },

  footer: "DuplexWorld-Omni."
};
