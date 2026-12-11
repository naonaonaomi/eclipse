// 指定された言語の辞書を読み込んで返す（en-US は英語の辞書を使う）

import "server-only";

import type { BaseLocale, Locale } from "./config";
import { localeMeta } from "./config";

import type { CommonMessages } from "./dictionaries/common/ja";
import type { AboutMessages } from "./dictionaries/about/ja";
import type { CharactersMessages } from "./dictionaries/characters/ja";
import type { FooterMessages } from "./dictionaries/footer/ja";
import type { MovieMessages } from "./dictionaries/movie/ja";
import type { HeroMessages } from "./dictionaries/home/hero/ja";
import type { MetaMessages } from "./dictionaries/meta/ja";
import type { ProductsMessages } from "./dictionaries/products/ja";
import type { NewsMessages } from "./dictionaries/news/ja";
import type { StatusMessages } from "./dictionaries/status/ja";
import type { SystemMessages } from "./dictionaries/system/ja";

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
        import("./dictionaries/home/hero/ja").then((m) => m.default),
        import("./dictionaries/news/ja").then((m) => m.default),
        import("./dictionaries/system/ja").then((m) => m.default),
        import("./dictionaries/about/ja").then((m) => m.default),
        import("./dictionaries/characters/ja").then((m) => m.default),
        import("./dictionaries/footer/ja").then((m) => m.default),
        import("./dictionaries/movie/ja").then((m) => m.default),
        import("./dictionaries/products/ja").then((m) => m.default),
        import("./dictionaries/meta/ja").then((m) => m.default),
        import("./dictionaries/status/ja").then((m) => m.default),
      ]);
      return { common, hero, news, system, about, characters, footer, movie, products, meta, status };
    },
    en: async () => {
      const [common, hero, news, system, about, characters, footer, movie, products, meta, status] = await Promise.all([
        import("./dictionaries/common/en").then((m) => m.default),
        import("./dictionaries/home/hero/en").then((m) => m.default),
        import("./dictionaries/news/en").then((m) => m.default),
        import("./dictionaries/system/en").then((m) => m.default),
        import("./dictionaries/about/en").then((m) => m.default),
        import("./dictionaries/characters/en").then((m) => m.default),
        import("./dictionaries/footer/en").then((m) => m.default),
        import("./dictionaries/movie/en").then((m) => m.default),
        import("./dictionaries/products/en").then((m) => m.default),
        import("./dictionaries/meta/en").then((m) => m.default),
        import("./dictionaries/status/en").then((m) => m.default),
      ]);
      return { common, hero, news, system, about, characters, footer, movie, products, meta, status };
    },
  };

  return bases[localeMeta[locale].base]();
}
