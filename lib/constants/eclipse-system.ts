// SYSTEMセクションの、言語に依存しない項目
// 文章は辞書の system から slug で引く

// 画像の置き場所
const art = "/eclipse/system";

// 戦闘と解析AIの画像の縦横比（幅 ÷ 高さ）
export const featureImageRatio = 1672 / 941;

// 戦闘の章で紹介する要素
export const combatFeatures = [
  { slug: "weapons",   name: "WEAPONS",   image: `${art}/1_weapons/1.webp` },
  { slug: "hacking",   name: "HACKING",   image: `${art}/2_hacking/2.webp` },
  { slug: "ghostlink", name: "GHOSTLINK", image: `${art}/3_ghost-link/3.webp` },
] as const;

// 戦闘の要素を特定する名前
export type CombatSlug = (typeof combatFeatures)[number]["slug"];

// 戦闘の要素1つ分の文章
export type CombatFeatureText = {
  label: string;    // 英字の名前に添える短い呼び名
  text: string;     // 説明文
  imageAlt: string; // 画像の代替テキスト
};

// 捜査の章で切り替えて見せる都市の風景
export const cityScenes = [
  { slug: "sky",       image: `${art}/4_city/1.webp` },
  { slug: "reservoir", image: `${art}/4_city/2.webp` },
  { slug: "outpost",   image: `${art}/4_city/3.webp` },
  { slug: "glacier",   image: `${art}/4_city/4.webp` },
  { slug: "facility",  image: `${art}/4_city/5.webp` },
] as const;

// 都市の風景を特定する名前
export type CitySceneSlug = (typeof cityScenes)[number]["slug"];

// 都市の風景1つ分の文章
export type CitySceneText = {
  name: string;     // 切り替えの札に出す場所の名前
  imageAlt: string; // 画像の代替テキスト
};

// 解析AI「CORTEX」の紹介に出す画像
export const cortexImage = `${art}/5_cortex/1.webp`;

// 仮置きの紹介カード「COMBAT DRIVE」。文章は辞書の system.showcase から引く
export const showcaseCard = {
  slug: "network-assault",
  title: ["COMBAT", "DRIVE"],
  images: combatFeatures.map((feature) => feature.image),
} as const;
