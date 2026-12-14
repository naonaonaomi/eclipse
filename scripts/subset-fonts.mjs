// サイトで使う文字だけを収めた和文・韓国語・中国語・アラビア語のフォントを app/fonts に作る
// npm run dev と npm run build の前に自動で動く。文字が変わっていなければ何もしない

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "app/fonts");
const cacheDir = path.join(root, "node_modules/.cache/fonts"); // 元のフォントの保存先
const glyphsFile = path.join(outDir, "glyphs.json");           // フォントに収めた文字の記録

// 文字を探すフォルダ
const textDirs = ["lib", "components", "app"];

// 明朝体で表示する文章の、辞書でのキーの名前
const serifKeys = ["tagline", "heading"];

// 文字コードの範囲を文字列にする
function range(from, to) {
  return Array.from({ length: to - from + 1 }, (_, index) => String.fromCodePoint(from + index)).join("");
}

// 文章に関係なく収める文字。和文の記号、ひらがな、カタカナ、全角の英数字
const baseText = range(0x3000, 0x303f) + range(0x3041, 0x3096) + range(0x30a1, 0x30fc) + range(0xff01, 0xff5e) + "‘’“”…—–※×";

// 辞書のフォルダと、和文フォントで表示する言語
const dictionariesDir = path.join(root, "lib/i18n/dictionaries");
const japaneseFontLocales = ["ja", "en"];

// 専用のフォントを使う言語と、フォントのファイル名に付ける名前
const scriptLocales = [
  { locale: "ko",      name: "kr" },
  { locale: "zh-Hans", name: "sc" },
  { locale: "zh-Hant", name: "tc" },
  { locale: "ar",      name: "arabic" },
];

// フォルダの中の .ts と .tsx を、コメントを除いて読む。accept を渡すと、通ったファイルだけを読む
function readSources(dir, accept = () => true) {
  return fs.readdirSync(dir, { withFileTypes: true }).map((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return readSources(file, accept);
    if (!/\.tsx?$/.test(entry.name) || !accept(file)) return "";

    return fs.readFileSync(file, "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/(^|[^:"'`])\/\/[^\n]*/g, "$1");
  }).join("\n");
}

// 重複を除いて文字コード順に並べる。半角の英数字は欧文フォントで出すので除く
function uniqueChars(text) {
  return [...new Set(text)].filter((char) => char.codePointAt(0) > 0x7f).sort().join("");
}

// ファイルが、その言語の辞書か
function isDictionaryOf(file, locales) {
  return locales.includes(path.basename(file).replace(/\.ts$/, ""));
}

// 明朝体で表示する文章を、辞書から抜き出す
function readSerifText(locales) {
  const serifPattern = new RegExp(`\\b(?:${serifKeys.join("|")})\\s*:\\s*(\\[[^\\]]*\\]|"[^"]*")`, "g");

  return [...readSources(dictionariesDir, (file) => isDictionaryOf(file, locales)).matchAll(serifPattern)].map((match) => match[1]).join("");
}

// フォントごとに、収める文字を集める
function collectText() {
  // 和文フォントには、専用のフォントを使う言語とラテン文字の言語の辞書を入れない
  const sources = textDirs.map((dir) => readSources(
    path.join(root, dir),
    (file) => !file.startsWith(dictionariesDir) || isDictionaryOf(file, japaneseFontLocales),
  )).join("\n");

  // 言語メニューに出す言語の名前
  const localeLabels = readSources(path.join(root, "lib/i18n"), (file) => path.basename(file) === "config.ts");

  const text = {
    sans: uniqueChars(baseText + sources),
    serif: uniqueChars(readSerifText(japaneseFontLocales)),
  };

  for (const { locale, name } of scriptLocales) {
    text[`sans-${name}`] = uniqueChars(localeLabels + readSources(dictionariesDir, (file) => isDictionaryOf(file, [locale])));
    text[`serif-${name}`] = uniqueChars(readSerifText([locale]));
  }

  return text;
}

// 作るフォント。axes は太さの指定で、省くとすべての太さを残す
const fontSource = "https://github.com/google/fonts/raw/main/ofl";
const fonts = [
  { key: "sans",         file: "noto-sans-jp.woff2",      url: `${fontSource}/notosansjp/NotoSansJP%5Bwght%5D.ttf` },
  { key: "serif",        file: "noto-serif-jp.woff2",     url: `${fontSource}/notoserifjp/NotoSerifJP%5Bwght%5D.ttf`,         axes: { wght: 700 } },
  { key: "sans-kr",      file: "noto-sans-kr.woff2",      url: `${fontSource}/notosanskr/NotoSansKR%5Bwght%5D.ttf` },
  { key: "serif-kr",     file: "noto-serif-kr.woff2",     url: `${fontSource}/notoserifkr/NotoSerifKR%5Bwght%5D.ttf`,         axes: { wght: 700 } },
  { key: "sans-sc",      file: "noto-sans-sc.woff2",      url: `${fontSource}/notosanssc/NotoSansSC%5Bwght%5D.ttf` },
  { key: "serif-sc",     file: "noto-serif-sc.woff2",     url: `${fontSource}/notoserifsc/NotoSerifSC%5Bwght%5D.ttf`,         axes: { wght: 700 } },
  { key: "sans-tc",      file: "noto-sans-tc.woff2",      url: `${fontSource}/notosanstc/NotoSansTC%5Bwght%5D.ttf` },
  { key: "serif-tc",     file: "noto-serif-tc.woff2",     url: `${fontSource}/notoseriftc/NotoSerifTC%5Bwght%5D.ttf`,         axes: { wght: 700 } },
  { key: "sans-arabic",  file: "noto-sans-arabic.woff2",  url: `${fontSource}/notosansarabic/NotoSansArabic%5Bwdth,wght%5D.ttf`, axes: { wdth: 100 } },
  { key: "serif-arabic", file: "noto-naskh-arabic.woff2", url: `${fontSource}/notonaskharabic/NotoNaskhArabic%5Bwght%5D.ttf`, axes: { wght: 700 } },
];

// 元のフォントを読む。手元になければダウンロードする
async function loadSource(url) {
  const cached = path.join(cacheDir, decodeURIComponent(path.basename(url)));
  if (fs.existsSync(cached)) return fs.readFileSync(cached);

  console.log(`ダウンロード中: ${url}`);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`ダウンロードに失敗しました（${response.status}）: ${url}`);

  const data = Buffer.from(await response.arrayBuffer());
  fs.mkdirSync(cacheDir, { recursive: true });
  fs.writeFileSync(cached, data);

  return data;
}

const text = collectText();

// 前回に収めた文字の記録
const recorded = fs.existsSync(glyphsFile) ? JSON.parse(fs.readFileSync(glyphsFile, "utf8")) : {};

// フォントがそろっていて、収める文字も前回と同じか
const upToDate = fonts.every(({ key, file }) => recorded[key] === text[key] && fs.existsSync(path.join(outDir, file)));

if (upToDate) {
  console.log("フォントは最新です。");
} else {
  const { default: subsetFont } = await import("subset-font");

  fs.mkdirSync(outDir, { recursive: true });

  for (const { key, file, url, axes } of fonts) {
    const subset = await subsetFont(await loadSource(url), text[key], { targetFormat: "woff2", variationAxes: axes });
    fs.writeFileSync(path.join(outDir, file), subset);
    console.log(`${file}: ${[...text[key]].length}文字、${Math.round(subset.length / 1024)}KB`);
  }

  fs.writeFileSync(glyphsFile, `${JSON.stringify(text, null, 2)}\n`);
}
