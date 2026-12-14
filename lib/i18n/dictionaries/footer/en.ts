import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "Release", value: "Now Available" },
    { label: "Players", value: "1" },
    { label: "Genre", value: "Sci-Fi Action-Adventure" },
    { label: "Rating", value: "CERO: C (Ages 15 and up)" },
  ],
  platforms: "Platforms",
  languages: {
    label: "Languages",
    value: "Japanese, English, French, Italian, German, Spanish, Polish, Portuguese (Brazil), Chinese (Traditional / Simplified), Korean, Arabic",
  },
  toTop: "Back to TOP",
  notices: [
    "This site is a promotional site for a fictional game, independently created for a portfolio. No actual game is sold or distributed.",
    "Except for the character illustrations in the \"CHARACTER\" section, all images on this site were created with generative AI.",
    "All rights to the real company names, product names, and logos belong to their respective owners. This site is not an official site of any of these companies and is not endorsed or sponsored by them. The platform information is part of the fictional setting.",
  ],
} satisfies FooterMessages;

export default messages;
