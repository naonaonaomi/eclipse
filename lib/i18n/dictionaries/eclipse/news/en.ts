import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  heading: "LATEST NEWS",
  carouselLabel: "Latest news",
  carouselRole: "carousel",
  previous: "Previous news",
  next: "Next news",
  trackLabel: "News list. Use the left and right arrow keys to move",
  scrollbarLabel: "Horizontal scroll position of the news",
  status: "News {current} / {total}",
  viewMore: "View details: {title}",
  backToNews: "Back to news",
  items: {
    "ver-1-2-echoes": {
      title: "Update Ver.1.2 “ECHOES” Now Available",
      body: "A major update adding the new area NEXUS-09, new Ghost Links, a photo mode, and more is now live.",
      imageAlt: "The futuristic city NEXUS-09 with towering megastructures",
    },
    "dlc-fragments-of-you": {
      title: "New DLC “Fragments of You” Announced",
      body: "A new story in search of lost memories.\nThe story DLC “Fragments of You” arrives October 24.",
      imageAlt: "Profile of a white-haired cyborg with purple eyes",
    },
    "event-ghost-signal": {
      title: "Limited-Time Event “GHOST SIGNAL” Begins",
      body: "Track down the unidentified Ghost Signal that has appeared in the city network.\nLimited missions and special rewards await.",
      imageAlt: "A figure looking up at a giant purple signal floating over the night city",
    },
    "ver-1-2-patch-notes": {
      title: "Ver.1.2 Update Details",
      body: "New areas, new actions, and more Ghost Links, along with feature improvements and balance adjustments.",
      imageAlt: "A figure in a black coat running through a purple-lit city",
    },
    "trailer-fragments-of-you": {
      title: "DLC “Fragments of You” Announcement Trailer",
      body: "“Are those memories truly yours?”\nA new story surrounding the Ghosts.\nWatch the latest trailer now.",
      imageAlt: "A dark cityscape pierced by purple light",
    },
  },
} satisfies NewsMessages;

export default messages;
