import type { BaseLocale, Locale } from "./config";
import { localeMeta } from "./config";
import { deepMerge, type DeepPartial } from "./merge";
import type { Dictionary } from "./types";

// 土台の訳文。戻り値を Dictionary に縛っているので、
// JSON にキーが足りなければここで型エラーになる
const bases: Record<BaseLocale, () => Promise<Dictionary>> = {
  ja: () => import("./dictionaries/ja.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
};

// 土台との差分だけを持つロケール。en-GB を足すときはここに1行足して
// dictionaries/en-GB.json に違う文言だけ書く
const overrides: Partial<
  Record<Locale, () => Promise<DeepPartial<Dictionary>>>
> = {
  // "en-GB": () => import("./dictionaries/en-GB.json").then((m) => m.default),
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
