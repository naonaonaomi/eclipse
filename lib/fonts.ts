// サイトで使うフォント。レイアウトと、サイト全体の404ページで読み込む

import { Arimo, Audiowide, Gelasio, Goldman, Orbitron } from "next/font/google";
import localFont from "next/font/local";

// 欧文フォント
const eclipseLatin = Arimo({
  variable: "--font-eclipse-latin",
  subsets: ["latin"],
  display: "swap",
});

// 和文フォント。サイトで使う文字だけを収めた Noto Sans JP
const eclipseJp = localFont({
  src: "../app/fonts/noto-sans-jp.woff2",
  variable: "--font-eclipse-jp",
  weight: "100 900",
  display: "swap",
  preload: false,
});

// 欧文の明朝系フォント
const eclipseSerifLatin = Gelasio({
  variable: "--font-eclipse-serif-latin",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// 和文の明朝体。見出しで使う文字だけを収めた Noto Serif JP
const eclipseSerifJp = localFont({
  src: "../app/fonts/noto-serif-jp.woff2",
  variable: "--font-eclipse-serif-jp",
  weight: "700",
  display: "swap",
  preload: false,
});

// セクション見出しの欧文の書体
const eclipseTitleLatin = Goldman({
  variable: "--font-eclipse-title-latin",
  weight: "700",
  subsets: ["latin"],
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
  subsets: ["latin"],
  display: "swap",
});

// <html> に付ける、フォントのCSS変数のクラス
export const fontVariables = [
  eclipseLatin,
  eclipseJp,
  eclipseSerifLatin,
  eclipseSerifJp,
  eclipseDisplayLatin,
  eclipseTitleLatin,
  eclipseMenuLatin,
].map((font) => font.variable).join(" ");
