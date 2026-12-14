import type { ProductsMessages } from "./ja";

const messages = {
  portfolioNotice: "Gioco fittizio. Non in vendita.",
  pageTitle: "Prodotti",
  teaserLink: "Vedi prodotti",
  platformLabel: "Seleziona una piattaforma",
  game: { heading: "FULL GAME", subheading: "Gioco base" },
  dlc: { heading: "DLC", subheading: "Contenuti aggiuntivi", note: "I DLC richiedono il gioco base sulla stessa piattaforma." },
  comingSoon: { heading: "COMING SOON", subheading: "Prossime uscite" },
  free: "GRATIS",
  onSale: "IN VENDITA",
  upcoming: "IN ARRIVO",
  availableSince: "Uscita: {date}",
  upcomingOn: "In arrivo: {date}",
  format: "Versione digitale",
  physical: "Versione fisica",
  price: "{price} ¥",
  taxIncluded: "JPY, tasse incluse",
  actionLabel: "{name}: {store}",
  details: "DETTAGLI",
  trailer: "GUARDA IL TRAILER",
  items: {
    "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
    "fragments-of-you": { name: "Fragments of You",          description: "Una nuova indagine sulle tracce di ricordi senza proprietario." },
    "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "Abiti da agente e aspetti per le armi" },
    "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "Colori aggiuntivi per la giacca da agente" },
  },
  stores: {
    nintendo:    "Nintendo eShop",
    playstation: "PlayStation Store",
    microsoft:   "Microsoft Store",
    steam:       "Steam",
  },
} satisfies ProductsMessages;

export default messages;
