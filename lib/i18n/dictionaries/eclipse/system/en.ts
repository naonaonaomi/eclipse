import type { SystemMessages } from "./ja";

const messages = {
  items: {
    "network-assault": {
      eyebrow: "ACTION / COMBAT",
      headline: "Slash. Shoot. Run. Hack.",
      description: "Break through the enemies that stand in the way of your investigation with physical skill and the power of the network. Hack enemy cyberbodies, security cameras, security systems, and city infrastructure in real time.",
    },
    "ghost-link": {
      eyebrow: "ABILITY / SPECIAL POWERS",
      headline: "The power of a Ghost vastly expands what is possible in investigation and combat.",
      description: "Through a special device secretly developed by Aegis, connect temporarily with a Ghost to draw out its special abilities.",
    },
    "memory-trace": {
      eyebrow: "INVESTIGATION / CASEWORK",
      headline: "One clue leads to the next suspect, and to a new case.",
      description: "Trace the memories, emotions, and cyberbody logs left behind by Ghosts and at crime scenes to uncover the truth. Examine scenes, analyze data, gather evidence, and question those involved.",
    },
    "cyberpunk-exploration": {
      eyebrow: "EXPLORATION / THE CITY",
      headline: "Into the other side of a city full of light.",
      description: "Explore the surface and the underside of a controlled city: corporate districts, sky cities, entertainment quarters, abandoned blocks, and underground networks. Along the way, discover hidden routes and facilities, illegal networks, and information about the case, drawing ever closer to the truth hidden in the city.",
    },
  },
} satisfies SystemMessages;

export default messages;
