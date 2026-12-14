import type { ProductsMessages } from "./ja";

const messages = {
  portfolioNotice: "Jogo fictício. Não está à venda.",
  pageTitle: "Produtos",
  teaserLink: "Ver produtos",
  platformLabel: "Selecione a plataforma",
  game: { heading: "FULL GAME", subheading: "Jogo base" },
  dlc: { heading: "DLC", subheading: "Conteúdo adicional", note: "O DLC requer o jogo base na mesma plataforma." },
  comingSoon: { heading: "COMING SOON", subheading: "Próximos lançamentos" },
  free: "GRÁTIS",
  onSale: "À VENDA",
  upcoming: "EM BREVE",
  availableSince: "Disponível desde {date}",
  upcomingOn: "Chega em {date}",
  format: "Versão digital",
  physical: "Versão física",
  price: "¥{price}",
  taxIncluded: "JPY, impostos incl.",
  actionLabel: "{name}: {store}",
  details: "VER DETALHES",
  trailer: "VER TRAILER",
  items: {
    "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
    "fragments-of-you": { name: "Fragments of You",          description: "Uma nova investigação no rastro de memórias sem dono." },
    "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "Trajes de agente e visuais de armas" },
    "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "Cores extras para a jaqueta de agente" },
  },
  stores: {
    nintendo:    "Nintendo eShop",
    playstation: "PlayStation Store",
    microsoft:   "Microsoft Store",
    steam:       "Steam",
  },
} satisfies ProductsMessages;

export default messages;
