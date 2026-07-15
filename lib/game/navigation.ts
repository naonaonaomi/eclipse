// ハンバーガーメニューとフッターで共用するリンク定義
// 項目を増やすときはここだけ直せば両方に反映される
export type GameNavLink = {
  href: string;
  label: string;
};

// 配列のまとまり＝メニュー上の区切り
export const gameNavGroups: GameNavLink[][] = [
  [
    { href: "/game/news", label: "NEWS" },
    { href: "/game/dlc", label: "DLC一覧" },
  ],
  [
    { href: "/game/story", label: "STORY" },
    { href: "/game/characters", label: "CHARACTERS" },
    { href: "/game/system", label: "SYSTEM" },
    { href: "/game/movie", label: "MOVIE" },
  ],
  [{ href: "/game/products", label: "PRODUCTS" }],
];

export const gameNavLinks: GameNavLink[] = gameNavGroups.flat();
