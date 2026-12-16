import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  carouselLabel: "Latest news",
  carouselRole: "carousel",
  trackLabel: "News list. Use the left and right arrow keys to move",
  scrollbarLabel: "Horizontal scroll position of the news",
  filterLabel: "Filter by category",
  allCategories: "ALL",
  categories: {
    UPDATE: "UPDATE",
    DLC:    "DLC",
    INFO:   "INFO",
    EVENT:  "EVENT & CAMPAIGN",
  },
  states: {
    ended: "ENDED",
  },
  status: "News {current} / {total}",
  viewerOpen: "Enlarge article",
  pageTitle: "News",
  moreLink: "View all",
  resultStatus: "{category} — articles: {count}",
  items: {
    "ver-1-2-echoes": {
      title: "Ver.1.2 “ECHOES” Now Available",
      body: "Adds a new area, GHOSTLINK abilities, and a photo mode. Combat and controls have also been improved.\nAvailable now on all platforms. The new area opens after you finish the main story.",
    },
    "dlc-fragments-of-you-date": {
      title: "Story DLC “Fragments of You” Arrives {date:+44}, {year:+44}",
      body: "The release date is set for the story DLC in search of lost memories.\nA new story surrounding the Ghosts begins with a case separate from the main game.",
      movieTitle: "Story DLC “Fragments of You” Release Date Trailer",
    },
    "ver-1-2-announce": {
      title: "Ver.1.2 “ECHOES” Coming {date:+18}",
      body: "A free update adding a new area, GHOSTLINK abilities, and a photo mode is scheduled for {date:+18}.\nImprovements and adjustments will be announced at release.",
      movieTitle: "Ver.1.2 “ECHOES” Update Trailer",
    },
    "dlc-fragments-of-you-reveal": {
      title: "Story DLC “Fragments of You” Announced",
      body: "A new investigation begins, tracing memories that belong to no one.\nThe release date for the story DLC will be announced at a later date.",
    },
    "event-steam-sale": {
      title: "20% Off Sale on the Steam Edition ({date:+0} – {date:+13})",
      body: "During the sale, the main game on Steam was 20% off the regular price.",
    },
    "ver-1-1-2": {
      title: "Ver.1.1.2 Now Available",
      body: "Fixed an issue where CORTEX analysis results were not displayed in some situations.\nStability in some areas has also been improved.",
    },
    "dlc-csb-field-colors": {
      title: "Free Cosmetic DLC “C.S.B. FIELD COLORS” Now Available",
      body: "Added new color variations for the investigator jacket.\nThis DLC changes appearance only and does not affect stats.",
    },
    "info-cortex-analysis": {
      title: "Investigation Video “CORTEX ANALYSIS” Released",
      body: "This gameplay video goes from collecting evidence to CORTEX’s analysis of movements and timelines.\nSee how investigation flows, apart from combat.",
      movieTitle: "Investigation Showcase “CORTEX ANALYSIS”",
    },
    "dlc-neon-veil-pack": {
      title: "Cosmetic DLC “NEON VEIL PACK” Now Available",
      body: "Added investigator outfits and weapon skins inspired by the city at night.\nThis DLC changes appearance only and does not affect combat performance.",
    },
    "ver-1-1-1": {
      title: "Ver.1.1.1 Now Available",
      body: "Fixed an issue where the lock-on target switched unintentionally during combat.\nThe CORTEX results display and destination guidance on the map have also been adjusted.",
    },
    "info-weapons-hacking": {
      title: "Action Video “WEAPONS & HACKING” Released",
      body: "This video introduces close combat with the blade, shooting with the handgun, and hacking enemies and equipment.\nSee the action that chains attacks to turn the tide of battle.",
      movieTitle: "Action Showcase “WEAPONS & HACKING”",
    },
    "ver-1-1": {
      title: "Ver.1.1 Now Available",
      body: "Added more options for subtitle size and control settings.\nThe CORTEX timeline display has also been revised to make information easier to follow during an investigation.",
    },
    "ver-1-0-2": {
      title: "Ver.1.0.2 Now Available",
      body: "Fixed an issue in some early missions where progress became impossible.\nIf you were stuck at that point, please try again after applying the update.",
    },
    "ver-1-0-1": {
      title: "Launch Day Update Ver.1.0.1 Now Available",
      body: "Improved stability and corrected some text and presentation.\nPlease update the game to the latest version before you start playing.",
    },
    "info-launch-trailer": {
      title: "Launch Trailer Released",
      body: "The launch trailer is out, featuring a story of cases involving Ghosts and high-speed action that combines blade, gun, and hacking.",
      movieTitle: "Launch Trailer",
    },
    "info-launch": {
      title: "ECLIPSE: GHOST AWAKENING Out Now",
      body: "The single-player sci-fi action-adventure in which you take on Ghost cases as a C.S.B. investigator is out now.\nBeyond investigation and high-speed combat, pursue the truth hidden in the city.",
    },
  },
} satisfies NewsMessages;

export default messages;
