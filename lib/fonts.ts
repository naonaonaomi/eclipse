// サイトで使うフォント。レイアウトと、サイト全体の404ページで読み込む

import { Arimo, Audiowide, Gelasio, Goldman, Orbitron } from "next/font/google";
import localFont from "next/font/local";
import type { BaseLocale } from "@/lib/i18n/config";

// 欧文フォント
const eclipseLatin = Arimo({
  variable: "--font-eclipse-latin",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// 和文フォント。サイトで使う文字だけを収めた Noto Sans JP。英語などラテン文字の言語でも使う
const eclipseJp = localFont({
  src: "../app/fonts/noto-sans-jp.woff2",
  variable: "--font-eclipse-local",
  weight: "100 900",
  display: "swap",
  preload: false,
});

// 欧文の明朝系フォント
const eclipseSerifLatin = Gelasio({
  variable: "--font-eclipse-serif-latin",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: false,
});

// 和文の明朝体。見出しで使う文字だけを収めた Noto Serif JP
const eclipseSerifJp = localFont({
  src: "../app/fonts/noto-serif-jp.woff2",
  variable: "--font-eclipse-serif-local",
  weight: "700",
  display: "swap",
  preload: false,
});

// セクション見出しの欧文の書体
const eclipseTitleLatin = Goldman({
  variable: "--font-eclipse-title-latin",
  weight: "700",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: false,
});

// システムカードの見出し
const eclipseDisplayLatin = Orbitron({
  variable: "--font-eclipse-display-latin",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// 縦に細長い欧文の書体
const eclipseMenuLatin = Audiowide({
  variable: "--font-eclipse-menu-latin",
  weight: "400",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// 韓国語のフォント。サイトで使う文字だけを収めた Noto Sans KR と Noto Serif KR
const eclipseKr = localFont({
  src: "../app/fonts/noto-sans-kr.woff2",
  variable: "--font-eclipse-local",
  weight: "100 900",
  display: "swap",
  preload: false,
});
const eclipseSerifKr = localFont({
  src: "../app/fonts/noto-serif-kr.woff2",
  variable: "--font-eclipse-serif-local",
  weight: "700",
  display: "swap",
  preload: false,
});

// 簡体字の中国語のフォント。サイトで使う文字だけを収めた Noto Sans SC と Noto Serif SC
const eclipseSc = localFont({
  src: "../app/fonts/noto-sans-sc.woff2",
  variable: "--font-eclipse-local",
  weight: "100 900",
  display: "swap",
  preload: false,
});
const eclipseSerifSc = localFont({
  src: "../app/fonts/noto-serif-sc.woff2",
  variable: "--font-eclipse-serif-local",
  weight: "700",
  display: "swap",
  preload: false,
});

// 繁体字の中国語のフォント。サイトで使う文字だけを収めた Noto Sans TC と Noto Serif TC
const eclipseTc = localFont({
  src: "../app/fonts/noto-sans-tc.woff2",
  variable: "--font-eclipse-local",
  weight: "100 900",
  display: "swap",
  preload: false,
});
const eclipseSerifTc = localFont({
  src: "../app/fonts/noto-serif-tc.woff2",
  variable: "--font-eclipse-serif-local",
  weight: "700",
  display: "swap",
  preload: false,
});

// アラビア語のフォント。サイトで使う文字だけを収めた Noto Sans Arabic と Noto Naskh Arabic
const eclipseArabic = localFont({
  src: "../app/fonts/noto-sans-arabic.woff2",
  variable: "--font-eclipse-lead",
  adjustFontFallback: false,
  weight: "100 900",
  display: "swap",
  preload: false,
});
const eclipseSerifArabic = localFont({
  src: "../app/fonts/noto-naskh-arabic.woff2",
  variable: "--font-eclipse-serif-lead",
  adjustFontFallback: false,
  weight: "700",
  display: "swap",
  preload: false,
});

// 和文フォントの代わりに使うフォント。ここにない言語は和文フォントを使う
const localFonts: Partial<Record<BaseLocale, { sans: typeof eclipseJp; serif: typeof eclipseJp }>> = {
  ko:        { sans: eclipseKr, serif: eclipseSerifKr },
  "zh-Hans": { sans: eclipseSc, serif: eclipseSerifSc },
  "zh-Hant": { sans: eclipseTc, serif: eclipseSerifTc },
};

// 欧文フォントより先に使うフォント。欧文フォントの代わりの Arial がアラビア文字を持つため、先に置く
const leadFonts: Partial<Record<BaseLocale, (typeof eclipseJp)[]>> = {
  ar: [eclipseArabic, eclipseSerifArabic],
};

// <html> に付ける、フォントのCSS変数のクラス。言語に合うフォントを選ぶ
export function fontVariables(locale: BaseLocale) {
  const { sans, serif } = localFonts[locale] ?? { sans: eclipseJp, serif: eclipseSerifJp };

  return [
    eclipseLatin,
    sans,
    eclipseSerifLatin,
    serif,
    eclipseDisplayLatin,
    eclipseTitleLatin,
    eclipseMenuLatin,
    ...(leadFonts[locale] ?? []),
  ].map((font) => font.variable).join(" ");
}
