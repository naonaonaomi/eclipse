import type { ProductsMessages } from "./ja";

const messages = {
  portfolioNotice: "Fictional game. Not for sale.",
  pageTitle: "Products",
  teaserLink: "Product details",
  platformLabel: "Select a platform",
  game: { heading: "BASE GAME", subheading: "Full Game" },
  dlc: { heading: "DLC", subheading: "Downloadable Content", note: "DLC requires the base game on the same platform." },
  comingSoon: { heading: "UPCOMING", subheading: "Future Releases" },
  free: "FREE",
  onSale: "AVAILABLE NOW",
  upcoming: "COMING SOON",
  availableSince: "Available since {date}",
  upcomingOn: "Coming {date}",
  format: "Digital edition",
  physical: "Physical edition",
  price: "¥{price}",
  taxIncluded: "JPY, tax incl.",
  actionLabel: "{name}: {store}",
  details: "VIEW DETAILS",
  trailer: "WATCH TRAILER",
  items: {
    "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
    "fragments-of-you": { name: "Fragments of You",          description: "A new investigation into memories that belong to no one." },
    "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "Agent outfit and weapon skins" },
    "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "Extra colors for the agent jacket" },
  },
  stores: {
    nintendo:    "Nintendo eShop",
    playstation: "PlayStation Store",
    microsoft:   "Microsoft Store",
    steam:       "Steam",
  },
} satisfies ProductsMessages;

export default messages;
