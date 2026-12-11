import type { MovieSlug } from "@/lib/constants/eclipse-movie";

// 動画ごとのタイトル。並び順は lib/constants/eclipse-movie.ts に合わせる
const items: Record<MovieSlug, string> = {
  "fragments-of-you": "追加ストーリーDLC「Fragments of You」アナウンストレーラー",
  "cortex-analysis":  "捜査パート紹介「CORTEX ANALYSIS」",
  "weapons-hacking":  "アクション紹介「WEAPONS & HACKING」",
  "launch-trailer":   "ローンチトレーラー",
};

const messages = {
  trackLabel: "動画の一覧",
  scrollbarLabel: "動画一覧のスクロールバー",
  items,
};

export type MovieMessages = typeof messages;

export default messages;
