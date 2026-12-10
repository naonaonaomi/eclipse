import { NextResponse, type NextRequest } from "next/server";
import { homePath } from "@/lib/constants/eclipse-site";
import { defaultLocale, isLocale, localeMeta, locales } from "@/lib/i18n/config";

// どのページにも当てはまらないパス。サイト全体の404ページを出すために使う
const notFoundPath = "/404";

// ロケールのない /eclipse/... へのアクセスを /ja/eclipse/... などへ送る
// 対応していないロケールのURLは、サイト全体の404ページにする
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, firstSegment, ...rest] = pathname.split("/");

  if (!firstSegment || isLocale(firstSegment)) return;

  if (`/${firstSegment}` === homePath) {
    request.nextUrl.pathname = `/${pickLocale(
      request.headers.get("accept-language"),
    )}${pathname}`;

    return NextResponse.redirect(request.nextUrl);
  }

  if (rest.length === 0) return;

  request.nextUrl.pathname = notFoundPath;

  return NextResponse.rewrite(request.nextUrl, { status: 404 });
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
  // 画像などのファイルと Next.js の内部のパスは対象外
  matcher: ["/((?!_next/|.*\\.).*)"],
};
