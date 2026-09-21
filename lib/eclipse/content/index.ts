import type { BaseLocale, Locale } from "@/lib/i18n/config";
import { localeMeta } from "@/lib/i18n/config";
import type { GameContent } from "./types";

// 言語を足すときは base ロケールごとに1ファイル作ってここに1行足す。
// 翻訳者に渡すのもこのファイル1枚で済む
const contents: Record<BaseLocale, () => Promise<GameContent>> = {
  ja: () => import("./ja").then((m) => m.jaContent),
  en: () => import("./en").then((m) => m.enContent),
};

export async function getGameContent(locale: Locale): Promise<GameContent> {
  return contents[localeMeta[locale].base]();
}
