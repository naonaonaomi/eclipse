import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "Release", value: "Now Available" },
    { label: "Players", value: "1" },
    { label: "Genre", value: "Sci-Fi Action-Adventure" },
    { label: "Rating", value: "CERO: B (Ages 12 and up)" },
  ],
  platforms: "Platforms",
  languages: {
    label: "Languages",
    value: "Japanese, English, French, Italian, German, Spanish, Polish, Portuguese (Brazil), Chinese (Traditional / Simplified), Korean, Arabic",
  },
  navLabel: "Footer navigation",
  toTop: "Back to TOP",
  notices: [
    "This is the official site of a fictional game. The game, updates, and products shown here do not exist.",
    "All images are concept visuals created with generative AI and are not actual game screens.",
    "All company names, product names, and logos shown are trademarks or registered trademarks of their respective owners. This site is not affiliated with any of them, and the listed platforms and rating are part of the fictional setting.",
  ],
} satisfies FooterMessages;

export default messages;
