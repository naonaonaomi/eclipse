import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGameContent } from "@/lib/eclipse/content";
import { getDlcEntry, getDlcSlugs } from "@/lib/eclipse/dlc/data";
import { gameSite } from "@/lib/eclipse/shared/site";
import { isLocale, locales } from "@/lib/i18n/config";
import { getDictionary, interpolate } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/routing";

// 全ロケール × 全DLCのLPをビルド時に静的生成する
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getDlcSlugs().map((slug) => ({ lang, slug })),
  );
}

export async function generateMetadata(
  props: PageProps<"/[lang]/eclipse/dlc/[slug]">,
): Promise<Metadata> {
  const { lang, slug } = await props.params;
  if (!isLocale(lang)) return {};

  const content = await getGameContent(lang);
  const dlc = content.dlc[slug];
  if (!dlc) return {};

  return {
    title: `${dlc.title} | ${gameSite.title} DLC`,
    description: dlc.summary,
  };
}

// 作品2：/[lang]/eclipse/dlc/[slug] — DLC専用LP
export default async function DlcLandingPage(
  props: PageProps<"/[lang]/eclipse/dlc/[slug]">,
) {
  const { lang, slug } = await props.params;

  if (!isLocale(lang)) notFound();

  const entry = getDlcEntry(slug);
  if (!entry) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);
  const dlc = content.dlc[slug];

  return (
    <div>
      {/* ヒーロー */}
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-black/4">
        <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/4 to-white" />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center">
          <p className="text-xs tracking-[0.4em] text-black">
            {dict.hero.series}
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-[0.15em] text-black sm:text-6xl">
            {dlc.title}
          </h1>
          <p className="mt-6 text-sm tracking-[0.2em] text-black">
            {dlc.catchphrase}
          </p>

          <p className="mt-10 border border-black/20 px-5 py-2 text-sm text-black">
            {interpolate(dict.dlc.releasedOn, {
              date: entry.releaseDate.replace(/-/g, "."),
            })}
            ／{dlc.price}
          </p>

          <button
            type="button"
            className="mt-10 bg-lime px-12 py-4 font-bold tracking-[0.2em] text-black transition-colors hover:bg-lime"
          >
            {dict.dlc.buyNow}
          </button>
        </div>
      </section>

      {/* 訴求ポイント */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-center text-sm tracking-[0.3em] text-black">
          {dict.dlc.featuresTitle}
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {dlc.features.map((feature) => (
            <article key={feature.title} className="border border-black/20">
              {/* スクショプレースホルダ（public/eclipse/dlc/ の画像に差し替え） */}
              <div className="flex aspect-video items-center justify-center bg-black/4 text-sm text-black">
                SCREENSHOT
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-black">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm text-black">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 購入導線（フッター直前） */}
      <section className="bg-black/4">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
          <h2 className="text-2xl font-bold text-black">{dlc.title}</h2>
          <p className="mt-4 text-3xl font-bold text-black">{dlc.price}</p>
          <button
            type="button"
            className="mt-10 bg-lime px-12 py-4 font-bold tracking-[0.2em] text-black transition-colors hover:bg-lime"
          >
            {dict.dlc.buyNow}
          </button>

          <Link
            href={localePath(lang, "/eclipse/dlc")}
            className="mt-10 text-sm text-black transition-colors hover:text-black"
          >
            {dict.dlc.backToList}
          </Link>
        </div>
      </section>
    </div>
  );
}
