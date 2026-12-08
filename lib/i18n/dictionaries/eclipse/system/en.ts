import type { SystemMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  tagline: ["Fight. Investigate. ", "Solve the case."],
  intro: "As an investigator with the C.S.B. Special Crimes Investigation Division, pursue cases involving Ghosts. \nA single-player sci-fi action-adventure where high-speed action and investigation intersect.",
  combat: {
    label: "",
    features: {
      weapons: {
        label: "",
        text: "Cut in with your blade up close and answer distant enemies with your handgun. Switch between them to match each enemy’s range and movement, and chain your attacks in one fluid motion.",
        imageAlt: "Sliding down a street, the investigator aims a handgun at a drone.",
      },
      hacking: {
        label: "",
        text: "Access nearby equipment and enemy cyberbodies to create openings to attack. Pick your target and turn the split-second opening into a combo.",
        imageAlt: "The investigator’s terminal shows a security camera and a door lock.",
      },
      ghostlink: {
        label: "",
        text: "Connect with a Ghost for a short time through a special device and draw out its abilities. Combine power beyond the limits of the body with your weapons for combos that are yours alone.",
        imageAlt: "Purple light runs along the arm of the investigator linked with a Ghost.",
      },
    },
  },
  investigation: {
    label: "",
    worldLabel: "",
    lead: "From entertainment districts to illegal dumping zones and underground networks. \nFollow the clues of each case and explore a city managed by AI. \nUncover hidden routes, facilities, and illegal networks, and close in on the truth through the memories left in the city.",
    scenesLabel: "Choose a city exploration image",
    scenes: {
      sky: {
        name: "Sky City",
        imageAlt: "Narrow skybridges connect a city floating above the clouds.",
      },
      reservoir: {
        name: "Flooded Facility",
        imageAlt: "A railed walkway crosses the water inside an old, flooded facility.",
      },
      outpost: {
        name: "Wasteland Outpost",
        imageAlt: "Solar panels and low buildings line the foot of a mountain lit by the setting sun.",
      },
      glacier: {
        name: "Glacier Bridge",
        imageAlt: "A suspension bridge spans an icy gorge in the snowy mountains, leading to a facility on the far side.",
      },
      facility: {
        name: "Inside the Facility",
        imageAlt: "Walkways and stairs wind around a giant pillar inside a facility.",
      },
    },
  },
  cortex: {
    label: "",
    imageAlt: "The investigator connects a terminal to a cyberbody’s arm and examines the records left behind.",
    paragraphs: [
      "The integrated analysis AI “CORTEX” helps you analyze the evidence you collect. \nIt visualizes people’s movements and the timeline of a case.",
      "Chase a contradiction in the records, or head for a newly surfaced location? \nRead the analysis and decide what to investigate next.",
    ],
  },
  showcase: {
    imagesLabel: "Switch images",
    imageLabel: "Image {current} / {total}",
    eyebrow: "ACTION / COMBAT",
    headline: "Slash. Shoot. Run. Hack.",
    description: "Hack any system in real time, from enemy cyberbodies to city infrastructure, and break through the enemies in your way.",
  },
} satisfies SystemMessages;

export default messages;
