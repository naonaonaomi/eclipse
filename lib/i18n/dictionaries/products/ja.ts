import type { ProductSlug, StoreId } from "@/lib/constants/products";

// 商品1件分の文言
type ProductText = {
  name: string;         // 商品名。\n の位置でカードの見出しを改行する
  description?: string; // 商品名の下に出す一言。本編にはない
};

// 商品ごとの文言。並び順は lib/constants/products.ts に合わせる
const items: Record<ProductSlug, ProductText> = {
  "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
  "fragments-of-you": { name: "Fragments of You",          description: "持ち主のいない記憶を追う、新たな捜査。" },
  "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "捜査官の衣装・武器外観" },
  "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "捜査官ジャケットの追加カラー" },
};

// 購入先のストアの名前
const stores: Record<StoreId, string> = {
  nintendo:    "ニンテンドーeショップ",
  playstation: "PlayStation Store",
  microsoft:   "Microsoft Store",
  steam:       "Steam",
};

const messages = {
  portfolioNotice: "※架空ゲームのため、実際にはご購入いただけません。",
  pageTitle: "商品詳細",
  teaserLink: "商品詳細を見る",                   // TOPページから製品ページへのリンク
  platformLabel: "プラットフォームを選択",
  game: { heading: "FULL GAME", subheading: "ゲーム本編" },
  dlc: { heading: "DLC", subheading: "追加コンテンツ", note: "DLCの利用には対応機種の本編が必要です。" },
  comingSoon: { heading: "COMING SOON", subheading: "今後の配信" },
  free: "無料",
  onSale: "販売中",
  upcoming: "配信予定",
  availableSince: "{date} 配信",                   // {date} は「2026.10.07」の形
  upcomingOn: "{date} 配信予定",                   // {date} は「2027年1月9日」の形
  format: "ダウンロード版",
  physical: "パッケージ版",
  price: "{price}円",                              // {price} は桁区切りした数字に置き換わる
  taxIncluded: "税込",
  actionLabel: "{name}：{store}",                  // 購入ボタンの読み上げ用の文言
  details: "詳細を見る",
  trailer: "トレーラーを見る",                     // サムネイルの読み上げ用の文言
  items,
  stores,
};

export type ProductsMessages = typeof messages;

export default messages;
