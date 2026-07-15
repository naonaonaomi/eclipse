import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDlc, getDlcSlugs } from "@/lib/game/dlc";

// ビルド時に全DLCのLPを静的生成する
export function generateStaticParams() {
  return getDlcSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/game/dlc/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const dlc = getDlc(slug);
  if (!dlc) return {};

  return {
    title: `${dlc.title} | ECLIPSE DLC`,
    description: dlc.summary,
  };
}

// 作品2：/game/dlc/[slug] — DLC専用LP
export default async function DlcLandingPage(
  props: PageProps<"/game/dlc/[slug]">,
) {
  const { slug } = await props.params;
  const dlc = getDlc(slug);

  if (!dlc) notFound();

  return (
    <div>
      {/* ヒーロー */}
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-zinc-900">
        <div className="absolute inset-0 bg-linear-to-b from-zinc-800 via-zinc-900 to-zinc-950" />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center">
          <p className="text-xs tracking-[0.4em] text-zinc-500">
            ECLIPSE ADDITIONAL CONTENT
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-[0.15em] text-zinc-50 sm:text-6xl">
            {dlc.title}
          </h1>
          <p className="mt-6 text-sm tracking-[0.2em] text-zinc-400">
            {dlc.catchphrase}
          </p>

          <p className="mt-10 border border-zinc-700 px-5 py-2 text-sm text-zinc-300">
            {dlc.releaseDate.replace(/-/g, ".")} 配信中／{dlc.price}
          </p>

          <button
            type="button"
            className="mt-10 bg-zinc-50 px-12 py-4 font-bold tracking-[0.2em] text-zinc-950 transition-colors hover:bg-zinc-300"
          >
            今すぐ購入
          </button>
        </div>
      </section>

      {/* 訴求ポイント */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-center text-sm tracking-[0.3em] text-zinc-500">
          FEATURES
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {dlc.features.map((feature) => (
            <article key={feature.title} className="border border-zinc-800">
              {/* スクショプレースホルダ（public/game/dlc/ の画像に差し替え） */}
              <div className="flex aspect-video items-center justify-center bg-zinc-900 text-sm text-zinc-600">
                SCREENSHOT
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-zinc-100">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm text-zinc-400">
                  {feature.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 購入導線（フッター直前） */}
      <section className="bg-zinc-900">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
          <h2 className="text-2xl font-bold text-zinc-100">{dlc.title}</h2>
          <p className="mt-4 text-3xl font-bold text-zinc-100">{dlc.price}</p>
          <button
            type="button"
            className="mt-10 bg-zinc-50 px-12 py-4 font-bold tracking-[0.2em] text-zinc-950 transition-colors hover:bg-zinc-300"
          >
            今すぐ購入
          </button>

          <Link
            href="/game/dlc"
            className="mt-10 text-sm text-zinc-500 transition-colors hover:text-zinc-300"
          >
            ← DLC一覧へ
          </Link>
        </div>
      </section>
    </div>
  );
}
