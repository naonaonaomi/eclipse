import type { ProductSlug } from "@/lib/constants/eclipse-products";

// 商品ごとの名前。並び順は lib/constants/eclipse-products.ts に合わせる
const items: Record<ProductSlug, string> = {
  "base-game":        "ゲーム本編",
  "fragments-of-you": "Fragments of You",
  "neon-veil-pack":   "NEON VEIL PACK",
  "csb-field-colors": "C.S.B. FIELD COLORS",
};

const messages = {
  platformLabel: "プラットフォームを選択",
  listLabel: "商品の一覧",
  price: "{price}円",                        // {price} は桁区切りした数字に置き換わる
  taxIncluded: "税込",
  free: "無料",
  buy: "購入する",
  get: "入手する",
  buyLabel: "{platform}版の{name}を{action}", // ボタンの読み上げ用の文言
  items,
};

export type ProductsMessages = typeof messages;

export default messages;
