import type { MetadataRoute } from "next";
import { gameSite, homePath } from "@/lib/constants/eclipse-site";
import { isLocale, localeMeta, localePath, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { fillTitle, gameFullTitle } from "@/lib/utils/eclipse-metadata";

export const dynamic = "force-static";

// 対応ロケール分のマニフェストをビルド時に生成する
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// ゲーム側のWebアプリマニフェスト。ホーム画面に追加したときの名前とアイコンを言語ごとに決める
export async function GET(_request: Request, { params }: RouteContext<"/[lang]/eclipse/manifest.webmanifest">) {
  const { lang } = await params;
  if (!isLocale(lang)) return new Response(null, { status: 404 });

  const dict = await getDictionary(lang);

  const manifest: MetadataRoute.Manifest = {
    name: gameFullTitle(dict),
    short_name: gameSite.title,
    description: fillTitle(dict.meta.description, dict),
    lang,
    dir: localeMeta[lang].dir,
    start_url: localePath(lang, homePath),
    scope: localePath(lang, homePath),
    display: "browser",
    background_color: gameSite.themeColor,
    theme_color: gameSite.themeColor,
    icons: [
      { src: gameSite.icons.app192, sizes: "192x192", type: "image/png" },
      { src: gameSite.icons.app512, sizes: "512x512", type: "image/png" },
      { src: gameSite.icons.maskable, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };

  return Response.json(manifest, { headers: { "Content-Type": "application/manifest+json" } });
}
