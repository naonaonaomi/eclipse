import type { GameContent } from "./types";

// 英語コンテンツ。キーは lib/eclipse/*.ts の slug / id と対応する
export const enContent: GameContent = {
  news: {
    "version-1-2-update": {
      title: "Version 1.2 update now available",
      summary:
        "Adds the new area “The Twilight Corridor” and a new skill tree.",
      body: ["Write the body text here.", "Write the body text here."],
    },
    "summer-event-2026": {
      title: "Limited-time summer event “Sunblaze Festival” begins",
      summary: "Limited-time quests and rewards are now live.",
      body: ["Write the body text here."],
    },
    "maintenance-2026-06-24": {
      title: "Scheduled maintenance notice",
      summary: "Maintenance will be performed to improve server stability.",
      body: ["Write the body text here."],
    },
  },

  characters: {
    reid: {
      name: "Reid",
      role: "Protagonist",
      catchphrase: "I'm the one who ends this eclipse.",
      description: ["Write the profile text here.", "Write the profile text here."],
      cv: "VA. Name here",
    },
    selia: {
      name: "Selia",
      role: "The Guide",
      catchphrase: "I'll stay by your side until dawn.",
      description: ["Write the profile text here."],
      cv: "VA. Name here",
    },
    garland: {
      name: "Garland",
      role: "Mercenary",
      catchphrase: "I work for what I'm paid.",
      description: ["Write the profile text here."],
      cv: "VA. Name here",
    },
    noire: {
      name: "Noire",
      role: "Mysterious Girl",
      catchphrase: "...So you've been devoured too.",
      description: ["Write the profile text here."],
      cv: "VA. Name here",
    },
  },

  dlc: {
    "twilight-corridor": {
      title: "The Twilight Corridor",
      catchphrase: "Beyond the sun that never sets.",
      summary: "A large post-game scenario continuing the main story.",
      price: "$19.99",
      features: [
        { title: "New scenario", description: "Write the pitch here." },
        { title: "New boss", description: "Write the pitch here." },
        { title: "New weapon class", description: "Write the pitch here." },
      ],
    },
    "crimson-oath": {
      title: "The Crimson Oath",
      catchphrase: "For whom does that blade swing?",
      summary: "A side story starring the mercenary Garland.",
      price: "$14.99",
      features: [
        { title: "Side scenario", description: "Write the pitch here." },
        { title: "Exclusive actions", description: "Write the pitch here." },
      ],
    },
  },

  movies: {
    "pv-03": {
      title: "Trailer 3: “The Twilight Corridor”",
      description: "Write the description here.",
    },
    "pv-02": {
      title: "Trailer 2: “Beyond the Battle”",
      description: "Write the description here.",
    },
    "pv-01": {
      title: "Teaser trailer",
      description: "Write the description here.",
    },
  },

  products: {
    standard: {
      edition: "Standard Edition",
      price: "$59.99",
      summary: "The base package for playing the main game.",
      contents: ["Main game"],
    },
    deluxe: {
      edition: "Deluxe Edition",
      price: "$79.99",
      summary: "The main game bundled with extra content and bonuses.",
      contents: [
        "Main game",
        "“The Twilight Corridor” DLC",
        "Digital soundtrack",
      ],
    },
    collectors: {
      edition: "Collector's Edition",
      price: "$149.99",
      summary: "A limited package including an art book and a figure.",
      contents: [
        "Main game",
        "“The Twilight Corridor” DLC",
        "Digital soundtrack",
        "Art book (128 pages)",
        "Acrylic stand",
      ],
    },
  },

  systems: {
    battle: {
      heading: "Battle",
      description: ["Write the description here.", "Write the description here."],
    },
    growth: {
      heading: "Growth",
      description: ["Write the description here."],
    },
    explore: {
      heading: "Exploration",
      description: ["Write the description here."],
    },
  },

  story: {
    catchphrase: "The sun was devoured, and the world sank into night.",
    intro: ["Write the story intro here.", "Write the story intro here."],
    body: [
      "Write the body text here.",
      "Write the body text here.",
      "Write the body text here.",
    ],
    terms: [
      { term: "The Eclipse", description: "Write the glossary entry here." },
      { term: "The Corridor", description: "Write the glossary entry here." },
      { term: "The Oathbound", description: "Write the glossary entry here." },
    ],
  },

  support: {
    faqs: {
      "save-data": {
        question: "Can I carry over my save data?",
        answer: "Write the answer here.",
      },
      "dlc-standalone": {
        question: "Can the DLC be purchased separately?",
        answer: "Write the answer here.",
      },
      online: {
        question: "Is an internet connection required?",
        answer: "Write the answer here.",
      },
    },
    specLabels: {
      os: "OS",
      cpu: "CPU",
      memory: "Memory",
      gpu: "Graphics",
      storage: "Storage",
    },
    seriesTitles: {
      "eclipse-1": "ECLIPSE",
      "eclipse-2": "ECLIPSE II - Azure Echoes -",
      "eclipse-origin": "ECLIPSE ORIGIN",
    },
  },
};
