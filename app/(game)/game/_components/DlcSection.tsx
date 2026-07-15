import Link from "next/link";
import SectionHeading from "@/components/game/SectionHeading";
import { getLatestDlc } from "@/lib/game/dlc";

// DLC：最新の追加コンテンツを1本だけ大きく訴求し、専用LPへ送る
export default function DlcSection() {
  const dlc = getLatestDlc();

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading title="DLC" japanese="追加コンテンツ" moreLink="/game/dlc" />

      <Link
        href={`/game/dlc/${dlc.slug}`}
        className="group mt-10 grid gap-8 border border-zinc-800 transition-colors hover:border-zinc-600 md:grid-cols-2"
      >
        {/* KVプレースホルダ（public/game/dlc/ の画像に差し替え） */}
        <div className="flex aspect-video items-center justify-center bg-zinc-900 text-sm text-zinc-600">
          DLC KEY VISUAL
        </div>

        <div className="flex flex-col justify-center p-8">
          <p className="text-xs tracking-[0.3em] text-zinc-500">
            {dlc.releaseDate.replace(/-/g, ".")} 配信
          </p>
          <h3 className="mt-3 text-3xl font-bold text-zinc-100">{dlc.title}</h3>
          <p className="mt-3 text-zinc-400">{dlc.catchphrase}</p>
          <p className="mt-6 text-sm text-zinc-500">{dlc.summary}</p>
          <span className="mt-8 text-sm text-zinc-300 transition-colors group-hover:text-white">
            特設ページを見る →
          </span>
        </div>
      </Link>
    </section>
  );
}
