// ECLIPSE のゲームシステム紹介カード。言語に依存しない項目を持つ
// 見出しや説明文は辞書の system.items から slug で引く

// カード1枚が持つ項目
type SystemCardBase = {
  slug: string;
  title: readonly [string, string]; // 英字タイトル。カードでは2行に分けて大きく出す
  image?: string;                   // 右側に出す画像のパス。省くとグレーの地だけになる
  mobileLayout?: "scaled";          // スマホでもPCの見た目を縮小してそのまま出す。省くと縦並びにする
};

// カードの一覧。表示順に並べる
const cards = [
  { slug: "network-assault",       title: ["NETWORK", "ASSAULT"],     mobileLayout: "scaled" },
  { slug: "ghost-link",            title: ["GHOST", "LINK"],          mobileLayout: "scaled" },
  { slug: "memory-trace",          title: ["MEMORY", "TRACE"] },
  { slug: "cyberpunk-exploration", title: ["CYBERPUNK", "EXPLORATION"] },
] as const satisfies readonly SystemCardBase[];

// カードを特定する名前
export type SystemSlug = (typeof cards)[number]["slug"];

// カード1枚分の型
export type SystemCard = SystemCardBase & { slug: SystemSlug };

export const systemCards: readonly SystemCard[] = cards;

// 辞書に持たせる、カード1枚分の翻訳テキスト
export type SystemCardText = {
  eyebrow: string;     // 左上のタブに出す分類（ACTION / 戦闘 など）
  headline: string;    // 短いキャッチコピー
  description: string; // 説明文
  imageAlt?: string;   // 画像の代替テキスト。画像を出すカードにだけ書く
};
