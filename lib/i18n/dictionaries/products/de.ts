import type { ProductsMessages } from "./ja";

const messages = {
  portfolioNotice: "Fiktives Spiel. Nicht käuflich.",
  pageTitle: "Produkte",
  teaserLink: "Produktdetails",
  platformLabel: "Plattform wählen",
  game: { heading: "FULL GAME", subheading: "Hauptspiel" },
  dlc: { heading: "DLC", subheading: "Zusatzinhalte", note: "Für DLC wird das Hauptspiel auf derselben Plattform benötigt." },
  comingSoon: { heading: "COMING SOON", subheading: "Demnächst" },
  free: "KOSTENLOS",
  onSale: "ERHÄLTLICH",
  upcoming: "DEMNÄCHST",
  availableSince: "Erhältlich seit {date}",
  upcomingOn: "Erscheint am {date}",
  format: "Download-Version",
  physical: "Box-Version",
  price: "{price} ¥",
  taxIncluded: "JPY, inkl. Steuern",
  actionLabel: "{name}: {store}",
  details: "MEHR DETAILS",
  trailer: "TRAILER ANSEHEN",
  items: {
    "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
    "fragments-of-you": { name: "Fragments of You",          description: "Eine neue Ermittlung auf der Spur herrenloser Erinnerungen." },
    "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "Ermittler-Outfit und Waffen-Skins" },
    "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "Zusatzfarben für die Ermittlerjacke" },
  },
  stores: {
    nintendo:    "Nintendo eShop",
    playstation: "PlayStation Store",
    microsoft:   "Microsoft Store",
    steam:       "Steam",
  },
} satisfies ProductsMessages;

export default messages;
