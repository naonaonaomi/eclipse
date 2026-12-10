// 翻訳辞書として用意している言語
export const baseLocales = ["ja", "en"] as const;
export type BaseLocale = (typeof baseLocales)[number];

export type LocaleMeta = {
  label: string;
  short: string;
  base: BaseLocale;
  dir: "ltr" | "rtl"; // ltr は左から右、rtl は右から左
};

// 対応ロケールを言語メニューの表示順に定義する
export const localeMeta = {
  "en-US":   { label: "English (US)",        short: "EN-US",   base: "en", dir: "ltr" },
  "en-GB":   { label: "English (UK)",        short: "EN-UK",   base: "en", dir: "ltr" },
  "en-Asia": { label: "English (Asia)",      short: "EN-ASIA", base: "en", dir: "ltr" },
  "en-AU":   { label: "English (AU)",        short: "EN-AU",   base: "en", dir: "ltr" },
  fr:        { label: "Français",            short: "FR",      base: "en", dir: "ltr" },
  it:        { label: "Italiano",            short: "IT",      base: "en", dir: "ltr" },
  de:        { label: "Deutsch",             short: "DE",      base: "en", dir: "ltr" },
  es:        { label: "Español",             short: "ES-ES",   base: "en", dir: "ltr" },
  pl:        { label: "Polski",              short: "PL",      base: "en", dir: "ltr" },
  "es-419":  { label: "Español (LATAM)",     short: "ES-US",   base: "en", dir: "ltr" },
  "pt-BR":   { label: "Português do Brasil", short: "PT-BR",   base: "en", dir: "ltr" },
  "zh-Hant": { label: "繁體中文",             short: "ZH-HANT", base: "en", dir: "ltr" },
  "zh-Hans": { label: "简体中文",             short: "ZH-HANS", base: "en", dir: "ltr" },
  ko:        { label: "한국어",               short: "KO-KR",   base: "en", dir: "ltr" },
  ar:        { label: "العربية",             short: "AR",      base: "en", dir: "rtl" },
  ja:        { label: "日本語",               short: "JA-JP",   base: "ja", dir: "ltr" },
} as const satisfies Record<string, LocaleMeta>;

// 対応ロケールの型
export type Locale = keyof typeof localeMeta;

// 詳細設定からロケール一覧を生成する
export const locales = Object.keys(localeMeta) as Locale[];

// 対応するブラウザ言語がない場合に使うロケール
export const defaultLocale: Locale = "ja";

// 文字列が対応ロケールか判定する
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// 言語だけ（ja）か、言語と国・地域（en-US、es-419）の形か。en-Asia は当てはまらない
const regionalTag = /^[a-z]{2,3}(-([A-Z]{2}|\d{3}))?$/;

// その言語の翻訳辞書があり、検索エンジンに言語版として伝えられるロケール
export const translatedLocales = locales.filter(
  (locale) => regionalTag.test(locale) && locale.split("-")[0] === localeMeta[locale].base,
);

// 検索エンジンに正規のページとして伝えるロケール。翻訳がなければ、表示している言語の代表を返す
export function canonicalLocale(locale: Locale): Locale {
  if (translatedLocales.includes(locale)) return locale;

  return translatedLocales.find((translated) => localeMeta[translated].base === localeMeta[locale].base) ?? defaultLocale;
}

// 内部パスにロケールを付ける
export function localePath(locale: Locale, path: string): string {
  return `/${locale}${path}`;
}
