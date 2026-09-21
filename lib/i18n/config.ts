// URLの言語・地域（locale）と辞書の言語（base）を分け、地域間で訳文を共有する。
// 例：en-US のURLでは、base が en なので各機能の en.ts を読む。
//
// 対応予定の全16ロケール。現在は ja・en-US のみ有効。
// 将来の言語切替UIは下表の順を予定。現在の表示順は locales に従う。
//
//   locale     label                 short    base      dir   状態
//   en-US      English (US)          EN-US    en        ltr   対応済み
//   en-GB      English (UK)          EN-UK    en        ltr   未
//   en-Asia    English (Asia)        EN-AS    en        ltr   未
//   en-AU      English (AU)          EN-AU    en        ltr   未
//   fr         Français              FR       fr        ltr   未
//   it         Italiano              IT       it        ltr   未
//   de         Deutsch               DE       de        ltr   未
//   es         Español               ES       es        ltr   未
//   pl         Polski                PL       pl        ltr   未
//   es-419     Español (LATAM)       ES-LA    es        ltr   未
//   pt-BR      Português do Brasil   PT-BR    pt        ltr   未
//   zh-Hant    繁體中文               繁       zh-Hant   ltr   未
//   zh-Hans    简体中文               简       zh-Hans   ltr   未
//   ko         한국어                 KO       ko        ltr   未
//   ar         العربية                AR       ar        rtl   未
//   ja         日本語                 JA       ja        ltr   対応済み
//
// base は12種類。英語4ロケールとスペイン語2ロケールは、それぞれ同じ辞書を使う。
// 地域別の差分読み込みは未実装。訳し分けが必要になった時点で追加する。
//
// 言語を追加する手順
// 1. 新しい base は baseLocales に追加し、各機能に <base>.ts を作る。
//    現在の配置先は dictionaries/common/ と dictionaries/eclipse/home/hero/。
//    各 ja.ts の型を import type し、satisfies で項目を検査する。
//    dictionaries.ts の bases に読み込みを追加する。既存 base の共有時はこの手順を省く。
// 2. locales にURL用コード、localeMeta に label・short・base・dir を追加する。
// 3. ビルドと、言語切替・リンク・表示を確認する。
//
// 辞書は共通文言を common/、専用文言をサイト・機能別に置き、フォルダに順番の番号は付けない。
// 文言追加時は各言語の辞書を更新する。機能追加時は dictionaries.ts の型と読み込みも更新する。
// ja.ts に as const を付けると訳文の型が日本語の値に固定されるため、付けない。
//
// ar は唯一のRTL（右から左）。<html dir> だけではHEROの left/right 指定は反転しない。
// 追加時に配置を調整し、表示を確認する。現在は未検証。

// 配列の順番が言語切替UIの表示順になる。
export const locales = ["ja", "en-US"] as const;
export type Locale = (typeof locales)[number];

// ブラウザの言語に対応するロケールがない場合も、この言語へ誘導する。
export const defaultLocale: Locale = "ja";

// URLの地域が異なっても、同じ base の辞書は共有する。
export const baseLocales = ["ja", "en"] as const;
export type BaseLocale = (typeof baseLocales)[number];

export type LocaleMeta = {
  label: string;      // 言語選択の表示名
  short: string;      // ヘッダー用の短縮名
  base: BaseLocale;   // 共有する辞書の言語
  dir: "ltr" | "rtl"; // ltr は左から右、rtl は右から左
};

export const localeMeta: Record<Locale, LocaleMeta> = {
  ja: { label: "日本語", short: "JA", base: "ja", dir: "ltr" },
  "en-US": { label: "English (US)", short: "EN-US", base: "en", dir: "ltr" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

// path は / で始まる言語コードなしの内部パスを渡す。外部URLやページ内アンカーには使わない。
export function localePath(locale: Locale, path: string): string {
  return `/${locale}${path}`;
}
