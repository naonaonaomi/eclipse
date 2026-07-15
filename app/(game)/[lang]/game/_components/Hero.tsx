import Link from "next/link";
import { gameSite } from "@/lib/game/site";
import type { Locale } from "@/lib/i18n/config";
import { interpolate } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/routing";
import type { Dictionary } from "@/lib/i18n/types";

// HERO：巨大KV＋最新アップデート告知＋CTA
type Props = {
  locale: Locale;
  dict: Dictionary;
};

export default function Hero({ locale, dict }: Props) {
  return (
    <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-zinc-900">
      {/* キービジュアルプレースホルダ（public/game/hero/ の画像に差し替え） */}
      <div className="absolute inset-0 bg-linear-to-b from-zinc-800 via-zinc-900 to-zinc-950" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">
        <p className="text-xs tracking-[0.4em] text-zinc-500">
          {dict.hero.series}
        </p>

        <h1 className="mt-6 text-6xl font-bold tracking-[0.15em] text-zinc-50 sm:text-8xl">
          {gameSite.title}
        </h1>
        <p className="mt-4 text-sm tracking-[0.3em] text-zinc-400">
          {dict.hero.subtitle}
        </p>

        {/* 最新アップデート告知 */}
        <p className="mt-10 border border-zinc-700 px-5 py-2 text-sm text-zinc-300">
          {interpolate(dict.hero.updateBadge, { version: gameSite.version })}
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href={localePath(locale, "/game/products")}
            className="bg-zinc-50 px-10 py-4 font-bold tracking-[0.2em] text-zinc-950 transition-colors hover:bg-zinc-300"
          >
            {dict.hero.buyNow}
          </Link>
          <Link
            href={localePath(locale, "/game/movie")}
            className="border border-zinc-600 px-10 py-4 font-bold tracking-[0.2em] text-zinc-100 transition-colors hover:border-zinc-300"
          >
            {dict.hero.watchPv}
          </Link>
        </div>
      </div>
    </section>
  );
}
