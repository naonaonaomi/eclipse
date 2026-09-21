// 多言語対応の設定。言語を追加するときに触るのは基本このファイルだけ。
//
// 【対応予定の全16ロケール】※ 下の localeMeta にある2つが対応済み
//   言語切替UIにはこの順で並べる想定。base が同じものは訳文ファイルを共有する。
//
//   locale     label                 short    base      dir   状態
//   ---------- --------------------- -------- --------- ----- --------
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
//   ar         العربية                AR       ar        rtl   未 ← 唯一のRTL
//   ja         日本語                 JA       ja        ltr   対応済み
//
//   16ロケールに対して base は12種類（en を4ロケールで、es を2ロケールで共有）。
//   つまり訳文ファイルは16セットではなく12セットで足りる。
//
// 【言語の増やし方】
//   1. 上の表の base がまだ無ければ baseLocales に足し、
//      lib/i18n/dictionaries/<base>.json と lib/eclipse/content/<base>.ts を作る
//   2. locales に URL 用のロケールを足す
//   3. localeMeta に上の表の行をそのまま書く
//   base を共有するロケール（en-GB など）は訳文を全文コピーせず、
//   違う部分だけ override で重ねる（lib/i18n/dictionaries.ts 参照）
//
//   ar を入れるときは dir: "rtl" になる。レイアウトは論理プロパティ
//   （ms-/me-/ps-/pe-/text-start）で組んであるので自動で反転するが、
//   実機での目視確認はまだ一度もしていない。

// URL に出るロケール。/ja/eclipse, /en-US/eclipse のように使う
export const locales = ["ja", "en-US"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ja";

// 訳文ファイルの実体。ロケールより粒度が粗い（en-US と en-GB は同じ "en" を土台にする）
export const baseLocales = ["ja", "en"] as const;
export type BaseLocale = (typeof baseLocales)[number];

export type LocaleMeta = {
  // 言語切替UIに出す表記。その言語の話者が読める綴りにする
  label: string;
  // ヘッダーバーに出す短縮表記。label だと "Português do Brasil" のように
  // 長すぎて狭い画面で収まらないため別に持つ。
  // 英語圏4種は EN だけだと見分けが付かないので EN-US / EN-UK のように書く
  short: string;
  base: BaseLocale;
  // ar を追加したら "rtl"。<html dir> に入る
  dir: "ltr" | "rtl";
};

export const localeMeta: Record<Locale, LocaleMeta> = {
  ja: { label: "日本語", short: "JA", base: "ja", dir: "ltr" },
  "en-US": { label: "English (US)", short: "EN-US", base: "en", dir: "ltr" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
