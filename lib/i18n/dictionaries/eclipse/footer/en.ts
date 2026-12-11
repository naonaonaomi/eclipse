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
    "This site is a creative portfolio work based on a fictional game. The game, updates, products, prices, and release dates shown here are fictional, and no game or product is sold or distributed.",
    "The images are concept visuals created with generative AI and are not actual game screens.",
    "All rights to the real company names, product names, and logos belong to their respective owners. This site is not an official site of any of these companies and is not endorsed or sponsored by them. The platform information is part of the fictional setting.",
  ],
} satisfies FooterMessages;

export default messages;
