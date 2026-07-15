import type { Metadata } from "next";
import Link from "next/link";
import PageHeading from "@/components/game/PageHeading";
import { getDlcList } from "@/lib/game/dlc";

export const metadata: Metadata = {
  title: "DLC一覧 | ECLIPSE 公式サイト",
  description: "ECLIPSE の追加コンテンツ（DLC）一覧。",
};

// /game/dlc：DLC一覧。各DLCの専用LPへ送る
export default function DlcListPage() {
  const dlcList = getDlcList();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading title="DLC" japanese="追加コンテンツ一覧" />

      <div className="mt-12 flex flex-col gap-8">
        {dlcList.map((dlc) => (
          <Link
            key={dlc.slug}
            href={`/game/dlc/${dlc.slug}`}
            className="group grid gap-8 border border-zinc-800 transition-colors hover:border-zinc-600 md:grid-cols-2"
          >
            {/* KVプレースホルダ（public/game/dlc/ の画像に差し替え） */}
            <div className="flex aspect-video items-center justify-center bg-zinc-900 text-sm text-zinc-600">
              DLC KEY VISUAL
            </div>

            <div className="flex flex-col justify-center p-8">
              <p className="text-xs tracking-[0.3em] text-zinc-500">
                {dlc.releaseDate.replace(/-/g, ".")} 配信
              </p>
              <h2 className="mt-3 text-2xl font-bold text-zinc-100">
                {dlc.title}
              </h2>
              <p className="mt-3 text-zinc-400">{dlc.catchphrase}</p>
              <p className="mt-6 text-sm text-zinc-500">{dlc.summary}</p>
              <span className="mt-8 text-sm text-zinc-300 transition-colors group-hover:text-white">
                特設ページを見る →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
