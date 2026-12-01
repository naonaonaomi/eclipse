// PRODUCTSセクションに並べる商品。言語に依存しない項目を持つ
// 商品名は辞書の products.items から slug で引く
// price は日本円の税込価格。0 は無料

export const products = [
  { slug: "base-game",        kind: "GAME",        price: 8580 },
  { slug: "fragments-of-you", kind: "STORY DLC",   price: 1980 },
  { slug: "neon-veil-pack",   kind: "COSTUME DLC", price: 550 },
  { slug: "csb-field-colors", kind: "FREE DLC",    price: 0 },
] as const;

// 商品を特定する名前
export type ProductSlug = (typeof products)[number]["slug"];
