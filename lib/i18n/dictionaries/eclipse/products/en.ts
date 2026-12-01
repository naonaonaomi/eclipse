import type { ProductsMessages } from "./ja";

const messages = {
  platformLabel: "Select a platform",
  listLabel: "Product list",
  price: "¥{price}",
  taxIncluded: "tax incl.",
  free: "FREE",
  buy: "BUY NOW",
  get: "GET",
  buyLabel: "{action}: {name} for {platform}",
  items: {
    "base-game":        "Base Game",
    "fragments-of-you": "Fragments of You",
    "neon-veil-pack":   "NEON VEIL PACK",
    "csb-field-colors": "C.S.B. FIELD COLORS",
  },
} satisfies ProductsMessages;

export default messages;
