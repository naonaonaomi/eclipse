// 指定された言語の辞書を読み込んで返す（en-US は英語の辞書を使う）

import "server-only";

import type { BaseLocale, Locale } from "./config";
import { localeMeta } from "./config";

import type { CommonMessages } from "./dictionaries/common/ja";
import type { AboutMessages } from "./dictionaries/eclipse/about/ja";
import type { CharactersMessages } from "./dictionaries/eclipse/characters/ja";
import type { FooterMessages } from "./dictionaries/eclipse/footer/ja";
import type { MovieMessages } from "./dictionaries/eclipse/movie/ja";
import type { HeroMessages } from "./dictionaries/eclipse/home/hero/ja";
import type { MetaMessages } from "./dictionaries/eclipse/meta/ja";
import type { ProductsMessages } from "./dictionaries/eclipse/products/ja";
import type { NewsMessages } from "./dictionaries/eclipse/news/ja";
import type { StatusMessages } from "./dictionaries/eclipse/status/ja";
import type { SystemMessages } from "./dictionaries/eclipse/system/ja";

export type Dictionary = {
  common: CommonMessages;
  hero: HeroMessages;
  news: NewsMessages;
  system: SystemMessages;
  about: AboutMessages;
  characters: CharactersMessages;
  footer: FooterMessages;
  movie: MovieMessages;
  products: ProductsMessages;
  meta: MetaMessages;
  status: StatusMessages;
};


export async function getDictionary(locale: Locale): Promise<Dictionary> {

  // 言語ごとの翻訳ファイルの読み込み
  const bases: Record<BaseLocale, () => Promise<Dictionary>> = {
    ja: async () => {
      const [common, hero, news, system, about, characters, footer, movie, products, meta, status] = await Promise.all([
        import("./dictionaries/common/ja").then((m) => m.default),
        import("./dictionaries/eclipse/home/hero/ja").then((m) => m.default),
        import("./dictionaries/eclipse/news/ja").then((m) => m.default),
        import("./dictionaries/eclipse/system/ja").then((m) => m.default),
        import("./dictionaries/eclipse/about/ja").then((m) => m.default),
        import("./dictionaries/eclipse/characters/ja").then((m) => m.default),
        import("./dictionaries/eclipse/footer/ja").then((m) => m.default),
        import("./dictionaries/eclipse/movie/ja").then((m) => m.default),
        import("./dictionaries/eclipse/products/ja").then((m) => m.default),
        import("./dictionaries/eclipse/meta/ja").then((m) => m.default),
        import("./dictionaries/eclipse/status/ja").then((m) => m.default),
      ]);
      return { common, hero, news, system, about, characters, footer, movie, products, meta, status };
    },
    en: async () => {
      const [common, hero, news, system, about, characters, footer, movie, products, meta, status] = await Promise.all([
        import("./dictionaries/common/en").then((m) => m.default),
        import("./dictionaries/eclipse/home/hero/en").then((m) => m.default),
        import("./dictionaries/eclipse/news/en").then((m) => m.default),
        import("./dictionaries/eclipse/system/en").then((m) => m.default),
        import("./dictionaries/eclipse/about/en").then((m) => m.default),
        import("./dictionaries/eclipse/characters/en").then((m) => m.default),
        import("./dictionaries/eclipse/footer/en").then((m) => m.default),
        import("./dictionaries/eclipse/movie/en").then((m) => m.default),
        import("./dictionaries/eclipse/products/en").then((m) => m.default),
        import("./dictionaries/eclipse/meta/en").then((m) => m.default),
        import("./dictionaries/eclipse/status/en").then((m) => m.default),
      ]);
      return { common, hero, news, system, about, characters, footer, movie, products, meta, status };
    },
  };

  return bases[localeMeta[locale].base]();
}
