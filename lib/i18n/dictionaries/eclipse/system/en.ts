import type { SystemMessages } from "./ja";

// スマホでは改行が消えて前後の行がつながるので、改行の前に空白を入れておく
const messages = {
  tagline: ["Fight. Investigate. ", "Solve the case."],
  intro: "As an investigator with the C.S.B. Special Crimes Investigation Division, pursue cases involving Ghosts. \nA single-player sci-fi action-adventure where high-speed action and investigation intersect.",
  combat: {
    label: "Battle",
    imageAlt: "In a near-future city, an investigator leaps between footholds while evading a pursuing drone.",
    lead: "Chain slashes and gunfire, dodge enemy attacks, and strike back. \nBreak the enemy’s guard with hacking and the abilities of a Ghost.",
    features: {
      weapons: {
        label: "Arms",
        text: "Cut in with your blade up close and answer distant enemies with your handgun. Choose between them to match each enemy’s range and movement, and chain your attacks in one fluid motion.",
        imageAlt: "Sliding down a street, the investigator aims a handgun at a drone.",
      },
      hacking: {
        label: "Intrusion",
        text: "Access nearby equipment and enemy cyberbodies to create openings to attack. Pick your target, then turn that brief opening into a combo.",
        imageAlt: "The investigator’s terminal shows a security camera and a door lock.",
      },
      ghostlink: {
        label: "Ghost Sync",
        text: "Connect with a Ghost for a short time through a special device and draw out its abilities. Combine power beyond the limits of the body with your weapons to build combos of your own.",
        imageAlt: "Purple light runs along the arm of the investigator linked with a Ghost.",
      },
    },
  },
  investigation: {
    label: "Casework",
    lead: "From entertainment districts to sky cities, abandoned blocks, and underground networks. \nFollow the clues of each case and explore a city managed by AI. \nUncover hidden routes, facilities, and illegal networks, and close in on the truth through the memories left in the city.",
    scenesLabel: "Choose a city exploration image",
    scenes: {
      sky: {
        name: "Sky City",
        imageAlt: "Narrow skybridges connect a city floating above the clouds.",
      },
      canal: {
        name: "Under the Overpasses",
        imageAlt: "A canal and walkways stretch beneath a city of layered overpasses.",
      },
      facility: {
        name: "Inside the Facility",
        imageAlt: "Walkways and stairs wind around a giant pillar inside a facility.",
      },
    },
  },
  cortex: {
    label: "Analysis AI",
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
