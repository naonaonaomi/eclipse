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
    { key: "news", path: "/eclipse/news" },
    { key: "dlc", path: "/eclipse/dlc" },
  ],
  [
    { key: "story", path: "/eclipse/story" },
    { key: "characters", path: "/eclipse/characters" },
    { key: "system", path: "/eclipse/system" },
    { key: "movie", path: "/eclipse/movie" },
  ],
  [{ key: "products", path: "/eclipse/products" }],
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
