import type { ProductsMessages } from "./ja";

const messages = {
  portfolioNotice: "Juego ficticio. No está a la venta.",
  pageTitle: "Productos",
  teaserLink: "Ver productos",
  platformLabel: "Elige una plataforma",
  game: { heading: "FULL GAME", subheading: "Juego base" },
  dlc: { heading: "DLC", subheading: "Contenido adicional", note: "Los DLC requieren el juego base en la misma plataforma." },
  comingSoon: { heading: "COMING SOON", subheading: "Próximos lanzamientos" },
  free: "GRATIS",
  onSale: "A LA VENTA",
  upcoming: "PRÓXIMAMENTE",
  availableSince: "Lanzamiento: {date}",
  upcomingOn: "Disponible el {date}",
  format: "Edición digital",
  physical: "Edición física",
  price: "{price} ¥",
  taxIncluded: "JPY, imp. incl.",
  actionLabel: "{name}: {store}",
  details: "VER DETALLES",
  trailer: "VER TRÁILER",
  items: {
    "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
    "fragments-of-you": { name: "Fragments of You",          description: "Una nueva investigación tras recuerdos que no pertenecen a nadie." },
    "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "Atuendo de agente y aspectos de armas" },
    "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "Colores extra para la chaqueta de agente" },
  },
  stores: {
    nintendo:    "Nintendo eShop",
    playstation: "PlayStation Store",
    microsoft:   "Microsoft Store",
    steam:       "Steam",
  },
} satisfies ProductsMessages;

export default messages;
