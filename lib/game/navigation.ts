import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";
import type { Dictionary } from "@/lib/i18n/types";

// ハンバーガーメニューとフッターで共用するリンク定義。
// ラベルは辞書の nav から引くので、ここにはキーとパスだけ置く
type NavKey = keyof Dictionary["nav"];

type NavItem = {
  key: NavKey;
  // ロケールを含まないパス。表示時に localePath() で /ja などを前置する
  path: string;
};

// 配列のまとまり＝メニュー上の区切り
const navGroups: NavItem[][] = [
  [
    { key: "news", path: "/game/news" },
    { key: "dlc", path: "/game/dlc" },
  ],
  [
    { key: "story", path: "/game/story" },
    { key: "characters", path: "/game/characters" },
    { key: "system", path: "/game/system" },
    { key: "movie", path: "/game/movie" },
  ],
  [{ key: "products", path: "/game/products" }],
];

export type NavLink = {
  href: string;
  label: string;
};

// Client Component にも渡せるよう、ただの配列にして返す
export function buildNavGroups(
  locale: Locale,
  dict: Dictionary,
): NavLink[][] {
  return navGroups.map((group) =>
    group.map(({ key, path }) => ({
      href: localePath(locale, path),
      label: dict.nav[key],
    })),
  );
}
