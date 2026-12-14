import type { ProductsMessages } from "./ja";

const messages = {
  portfolioNotice: "Fikcyjna gra. Nie jest na sprzedaż.",
  pageTitle: "Produkty",
  teaserLink: "O produkcie",
  platformLabel: "Wybierz platformę",
  game: { heading: "FULL GAME", subheading: "Gra podstawowa" },
  dlc: { heading: "DLC", subheading: "Zawartość dodatkowa", note: "DLC wymaga gry podstawowej na tę samą platformę." },
  comingSoon: { heading: "COMING SOON", subheading: "Wkrótce" },
  free: "DARMOWE",
  onSale: "W SPRZEDAŻY",
  upcoming: "WKRÓTCE",
  availableSince: "Dostępne od {date}",
  upcomingOn: "Premiera {date}",
  format: "Wersja cyfrowa",
  physical: "Wersja pudełkowa",
  price: "{price} ¥",
  taxIncluded: "JPY, z podatkiem",
  actionLabel: "{name}: {store}",
  details: "SZCZEGÓŁY",
  trailer: "ZOBACZ ZWIASTUN",
  items: {
    "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
    "fragments-of-you": { name: "Fragments of You",          description: "Nowe śledztwo tropem wspomnień, które nie należą do nikogo." },
    "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "Strój śledczego i skórki broni" },
    "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "Dodatkowe kolory kurtki śledczego" },
  },
  stores: {
    nintendo:    "Nintendo eShop",
    playstation: "PlayStation Store",
    microsoft:   "Microsoft Store",
    steam:       "Steam",
  },
} satisfies ProductsMessages;

export default messages;
