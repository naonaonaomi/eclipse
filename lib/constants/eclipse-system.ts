// ECLIPSE のゲームシステム紹介カード。言語に依存しない項目を持つ
// 見出しや説明文は辞書の system.items から slug で引く

// カード1枚が持つ項目
type SystemCardBase = {
  id: number;
  slug: string;
  title: readonly [string, string];
};

export const systemImageCount = 3;

const cards = [
  { id: 1, slug: "network-assault",       title: ["COMBAT", "DRIVE"] },
  { id: 2, slug: "ghost-link",            title: ["GHOST", "LINK"] },
  { id: 3, slug: "memory-trace",          title: ["MEMORY", "TRACE"] },
  { id: 4, slug: "cyberpunk-exploration", title: ["CITY", "DIVE"] },
] as const satisfies readonly SystemCardBase[];

// カードを特定する名前
export type SystemSlug = (typeof cards)[number]["slug"];

// カード1枚分の型
export type SystemCard = SystemCardBase & { slug: SystemSlug };

export const systemCards: readonly SystemCard[] = cards;

export type SystemCardText = {
  eyebrow: string;     // 左上のタブに出す分類（ACTION / 戦闘 など）
  headline: string;    // 短いキャッチコピー
  description: string; // 説明文
  imageAlt?: string;   // 画像の代替テキスト。画像を出すカードにだけ書く
};
