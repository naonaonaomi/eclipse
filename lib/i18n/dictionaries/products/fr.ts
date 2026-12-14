import type { ProductsMessages } from "./ja";

const messages = {
  portfolioNotice: "Jeu fictif. Non disponible à la vente.",
  pageTitle: "Produits",
  teaserLink: "Nos produits",
  platformLabel: "Choisir une plateforme",
  game: { heading: "FULL GAME", subheading: "Jeu de base" },
  dlc: { heading: "DLC", subheading: "Contenu additionnel", note: "Les DLC nécessitent le jeu de base sur la même plateforme." },
  comingSoon: { heading: "COMING SOON", subheading: "Prochaines sorties" },
  free: "GRATUIT",
  onSale: "EN VENTE",
  upcoming: "À VENIR",
  availableSince: "Sorti le {date}",
  upcomingOn: "Sortie le {date}",
  format: "Édition numérique",
  physical: "Édition physique",
  price: "{price} ¥",
  taxIncluded: "JPY, TTC",
  actionLabel: "{name} : {store}",
  details: "DÉTAILS",
  trailer: "VOIR LE TRAILER",
  items: {
    "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
    "fragments-of-you": { name: "Fragments of You",          description: "Une nouvelle enquête sur des souvenirs sans propriétaire." },
    "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "Tenue d’agent et skins d’armes" },
    "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "Nouveaux coloris de la veste d’agent" },
  },
  stores: {
    nintendo:    "Nintendo eShop",
    playstation: "PlayStation Store",
    microsoft:   "Microsoft Store",
    steam:       "Steam",
  },
} satisfies ProductsMessages;

export default messages;
