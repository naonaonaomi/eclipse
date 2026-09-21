import "server-only";

import type { BaseLocale, Locale } from "./config";
import { localeMeta } from "./config";

import type { CommonMessages } from "./dictionaries/common/ja";
import type { HeroMessages } from "./dictionaries/eclipse/home/hero/ja";

export type Dictionary = {
  common: CommonMessages;
  hero: HeroMessages;
};

// 指定された言語の辞書を読み込んで返す（en-US は英語の辞書を使う）
export async function getDictionary(locale: Locale): Promise<Dictionary> {

  // 日本語・英語それぞれの翻訳ファイルを読み込む処理を登録する
  const bases: Record<BaseLocale, () => Promise<Dictionary>> = {
    ja: async () => {
      const [common, hero] = await Promise.all([
        import("./dictionaries/common/ja").then((m) => m.default),
        import("./dictionaries/eclipse/home/hero/ja").then((m) => m.default),
      ]);
      return { common, hero };
    },
    en: async () => {
      const [common, hero] = await Promise.all([
        import("./dictionaries/common/en").then((m) => m.default),
        import("./dictionaries/eclipse/home/hero/en").then((m) => m.default),
      ]);
      return { common, hero };
    },
  };

  return bases[localeMeta[locale].base]();
}
