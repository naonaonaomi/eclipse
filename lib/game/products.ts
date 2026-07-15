// PRODUCTS（商品情報）データ
export type Product = {
  id: string;
  edition: string;
  price: string;
  summary: string;
  contents: string[];
  recommended: boolean;
};

const products: Product[] = [
  {
    id: "standard",
    edition: "通常版",
    price: "¥7,920（税込）",
    summary: "本編をあそぶための基本パッケージ。",
    contents: ["ゲーム本編"],
    recommended: false,
  },
  {
    id: "deluxe",
    edition: "デラックス版",
    price: "¥10,780（税込）",
    summary: "本編に加えて追加コンテンツと特典を同梱。",
    contents: ["ゲーム本編", "DLC「黄昏の回廊」", "デジタルサウンドトラック"],
    recommended: true,
  },
  {
    id: "collectors",
    edition: "コレクターズエディション",
    price: "¥19,800（税込）",
    summary: "設定資料集やフィギュアを含む限定パッケージ。",
    contents: [
      "ゲーム本編",
      "DLC「黄昏の回廊」",
      "デジタルサウンドトラック",
      "設定資料集（128P）",
      "アクリルスタンド",
    ],
    recommended: false,
  },
];

export function getProducts(): Product[] {
  return products;
}
