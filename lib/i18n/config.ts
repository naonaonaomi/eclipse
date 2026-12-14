// 翻訳辞書として用意している言語
export const baseLocales = ["ja", "en", "fr", "it", "de", "es", "pl", "es-419", "pt-BR", "zh-Hant", "zh-Hans", "ko", "ar"] as const;
export type BaseLocale = (typeof baseLocales)[number];

export type LocaleMeta = {
  label: string;
  short: string;
  base: BaseLocale;
  dir: "ltr" | "rtl"; // 文の向き。rtl は右から左。画面の配置は変えない
};

// 対応ロケールを言語メニューの表示順に定義する
export const localeMeta = {
  "en-US":   { label: "English (US)",        short: "EN-US",   base: "en",      dir: "ltr" },
  "en-GB":   { label: "English (UK)",        short: "EN-UK",   base: "en",      dir: "ltr" },
  "en-Asia": { label: "English (Asia)",      short: "EN-ASIA", base: "en",      dir: "ltr" },
  "en-AU":   { label: "English (AU)",        short: "EN-AU",   base: "en",      dir: "ltr" },
  fr:        { label: "Français",            short: "FR",      base: "fr",      dir: "ltr" },
  it:        { label: "Italiano",            short: "IT",      base: "it",      dir: "ltr" },
  de:        { label: "Deutsch",             short: "DE",      base: "de",      dir: "ltr" },
  es:        { label: "Español",             short: "ES-ES",   base: "es",      dir: "ltr" },
  pl:        { label: "Polski",              short: "PL",      base: "pl",      dir: "ltr" },
  "es-419":  { label: "Español (LATAM)",     short: "ES-US",   base: "es-419",  dir: "ltr" },
  "pt-BR":   { label: "Português do Brasil", short: "PT-BR",   base: "pt-BR",   dir: "ltr" },
  "zh-Hant": { label: "繁體中文",             short: "ZH-HANT", base: "zh-Hant", dir: "ltr" },
  "zh-Hans": { label: "简体中文",             short: "ZH-HANS", base: "zh-Hans", dir: "ltr" },
  ko:        { label: "한국어",               short: "KO-KR",   base: "ko",      dir: "ltr" },
  ar:        { label: "العربية",             short: "AR",      base: "ar",      dir: "rtl" },
  ja:        { label: "日本語",               short: "JA-JP",   base: "ja",      dir: "ltr" },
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

// 中国語のタグを、繁体字か簡体字のロケールにする。中国語でなければ undefined
function chineseLocale(tag: string): Locale | undefined {
  if (!/^zh\b/i.test(tag)) return undefined;

  return /-(hant|tw|hk|mo)\b/i.test(tag) ? "zh-Hant" : "zh-Hans";
}

// Accept-Language から対応ロケールを選ぶ。完全一致がなければ言語だけの一致で選ぶ
export function pickLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;

  const requested = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params
        .map((param) => param.trim())
        .find((param) => param.startsWith("q="));
      return { tag: tag.trim(), q: q ? Number(q.slice(2)) : 1 };
    })
    .filter((entry) => entry.tag && !Number.isNaN(entry.q))
    .sort((a, b) => b.q - a.q);

  for (const { tag } of requested) {
    const chinese = chineseLocale(tag);
    if (chinese) return chinese;

    const exact = locales.find(
      (locale) => locale.toLowerCase() === tag.toLowerCase(),
    );
    if (exact) return exact;

    const language = tag.split("-")[0].toLowerCase();
    const byLanguage = locales.find(
      (locale) => locale.split("-")[0].toLowerCase() === language,
    );
    if (byLanguage) return byLanguage;
  }

  return defaultLocale;
}

// 言語だけ（ja）か、言語と国・地域（en-US、es-419）の形か。en-Asia は当てはまらない
const regionalTag = /^[a-z]{2,3}(-([A-Z]{2}|\d{3}))?$/;

// 検索エンジンに言語版として伝えるロケール。辞書と同じ名前か、辞書の言語に国・地域を付けたもの
export const translatedLocales = locales.filter(
  (locale) => locale === localeMeta[locale].base || (regionalTag.test(locale) && locale.split("-")[0] === localeMeta[locale].base),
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
