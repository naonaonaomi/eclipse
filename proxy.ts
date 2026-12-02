import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, localeMeta, locales } from "@/lib/i18n/config";

// ロケールのない /eclipse/... へのアクセスを /ja/eclipse/... などへ送る
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, firstSegment] = pathname.split("/");

  if (isLocale(firstSegment)) return;

  request.nextUrl.pathname = `/${pickLocale(
    request.headers.get("accept-language"),
  )}${pathname}`;

  return NextResponse.redirect(request.nextUrl);
}

// Accept-Language から対応ロケールを選ぶ。完全一致がなければ言語だけの一致で選ぶ
function pickLocale(acceptLanguage: string | null) {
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
    const exact = locales.find(
      (locale) => locale.toLowerCase() === tag.toLowerCase(),
    );
    if (exact) return exact;

    const language = tag.split("-")[0].toLowerCase();
    const byLanguage = locales.find(
      (locale) => localeMeta[locale].base === language,
    );
    if (byLanguage) return byLanguage;
  }

  return defaultLocale;
}

export const config = {
  // public/eclipse 配下の画像などは対象外
  matcher: ["/eclipse", "/eclipse/((?!.*\\.).*)"],
};
