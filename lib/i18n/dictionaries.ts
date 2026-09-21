import type { BaseLocale, Locale } from "./config";
import { localeMeta } from "./config";
import { deepMerge, type DeepPartial } from "./merge";
import type { Dictionary } from "./types";

// 土台の訳文。戻り値を Dictionary に縛っているので、
// JSON にキーが足りなければここで型エラーになる
const bases: Record<BaseLocale, () => Promise<Dictionary>> = {
  ja: async () => {
    const [common, hero] = await Promise.all([
      import("./dictionaries/common/ja.json").then((m) => m.default),
      import("./dictionaries/eclipse/home/hero/ja.json").then((m) => m.default),
    ]);
    return { common, hero };
  },
  en: async () => {
    const [common, hero] = await Promise.all([
      import("./dictionaries/common/en.json").then((m) => m.default),
      import("./dictionaries/eclipse/home/hero/en.json").then((m) => m.default),
    ]);
    return { common, hero };
  },
};

// 土台との差分だけを持つロケール。en-GB を足すときはここに1行足して
// 各機能フォルダの en-GB.json に違う文言だけ書き、対応するキーにまとめる
const overrides: Partial<
  Record<Locale, () => Promise<DeepPartial<Dictionary>>>
> = {
  // "en-GB": async () => ({
  //   common: await import("./dictionaries/common/en-GB.json").then((m) => m.default),
  // }),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const base = await bases[localeMeta[locale].base]();
  const override = await overrides[locale]?.();

  return override ? deepMerge(base, override) : base;
}

// "{version} 配信中" のような文言に値を差し込む
export function interpolate(
  template: string,
  values: Record<string, string>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? values[key] : match,
  );
}
