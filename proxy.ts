import { NextResponse, type NextRequest } from "next/server";
import { homePath, productsPath } from "@/lib/constants/site";
import { isLocale, pickLocale } from "@/lib/i18n/config";

// 言語なしのURLでも受け付けるページ
const pagePaths: string[] = [homePath, productsPath];

// 言語のない / や /products へのアクセスを /ja や /ja/products などへ送る
// それ以外の言語のないURLと、対応していない言語のURLは、ブラウザの言語の404ページにする
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, firstSegment] = pathname.split("/");

  if (isLocale(firstSegment)) return;

  const locale = pickLocale(request.headers.get("accept-language"));

  // 言語を除いたパス。TOPページは空文字になる
  const path = pathname === "/" ? "" : pathname;

  if (pagePaths.includes(path)) {
    request.nextUrl.pathname = `/${locale}${path}`;

    return NextResponse.redirect(request.nextUrl);
  }

  request.nextUrl.pathname = `/${locale}${pathname}`;

  return NextResponse.rewrite(request.nextUrl, { status: 404 });
}

export const config = {
  // 画像などのファイルと Next.js の内部のパスは対象外
  matcher: ["/((?!_next/|.*\\.).*)"],
};
