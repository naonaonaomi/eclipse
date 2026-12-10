import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/constants/site";

// クローラーに巡回の範囲とサイトマップの場所を伝える
// 検索結果に出さないページは、各ページの noindex で指定する
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
