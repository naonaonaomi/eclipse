import type { SystemMessages } from "./ja";

const messages = {
  imagesLabel: "Switch images",
  imageLabel: "Image {current} / {total}",
  items: {
    "network-assault": {
      eyebrow: "ACTION / COMBAT",
      headline: "Slash. Shoot. Run. Hack.",
      description: "Hack any system in real time, from enemy cyberbodies to city infrastructure, and break through the enemies in your way.",
    },
    "ghost-link": {
      eyebrow: "ABILITY / SPECIAL POWERS",
      headline: "Awaken a new power.",
      description: "Link with a Ghost through a special device. Its reality-defying power opens up new possibilities in investigation and combat.",
    },
    "memory-trace": {
      eyebrow: "INVESTIGATION / CASEWORK",
      headline: "One clue leads to the next case.",
      description: "Trace the memories, emotions, and cyberbody logs left behind by Ghosts and at crime scenes to close in on the truth.",
    },
    "cyberpunk-exploration": {
      eyebrow: "EXPLORATION / THE CITY",
      headline: "Into the other side of a city full of light.",
      description: "Explore both faces of the city: megacorporate districts, sky cities, entertainment quarters, abandoned blocks, and illegal underground networks.",
    },
  },
} satisfies SystemMessages;

export default messages;
