import type { MetadataRoute } from "next";
import { portfolioSite } from "@/lib/constants/portfolio-site";

export const dynamic = "force-static";

// ポートフォリオ側のWebアプリマニフェスト。ホーム画面に追加したときの名前とアイコンを決める
export function GET() {
  const manifest: MetadataRoute.Manifest = {
    name: portfolioSite.title,
    short_name: portfolioSite.author,
    description: portfolioSite.description,
    lang: "ja",
    start_url: "/",
    scope: "/",
    display: "browser",
    background_color: portfolioSite.themeColor,
    theme_color: portfolioSite.themeColor,
    icons: [
      { src: portfolioSite.icons.app192, sizes: "192x192", type: "image/png" },
      { src: portfolioSite.icons.app512, sizes: "512x512", type: "image/png" },
      { src: portfolioSite.icons.maskable, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };

  return Response.json(manifest, { headers: { "Content-Type": "application/manifest+json" } });
}
