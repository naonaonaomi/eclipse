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

// 辞書の区分と、その翻訳ファイルを置くフォルダ
const sections: Record<keyof Dictionary, string> = {
  common:     "common",
  hero:       "home/hero",
  news:       "news",
  system:     "system",
  about:      "about",
  characters: "characters",
  footer:     "footer",
  movie:      "movie",
  products:   "products",
  meta:       "meta",
  status:     "status",
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const base: BaseLocale = localeMeta[locale].base;

  // 区分ごとの翻訳ファイルの読み込み
  const entries = await Promise.all(
    Object.entries(sections).map(async ([key, folder]) => {
      const loaded = await import(`./dictionaries/${folder}/${base}.ts`);

      return [key, loaded.default];
    }),
  );

  return Object.fromEntries(entries) as Dictionary;
}
