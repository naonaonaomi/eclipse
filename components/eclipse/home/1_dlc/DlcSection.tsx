import Link from "next/link";
import SectionHeading from "@/components/eclipse/SectionHeading";
import type { GameContent } from "@/lib/eclipse/content/types";
import { getLatestDlc } from "@/lib/eclipse/dlc/data";
import type { Locale } from "@/lib/i18n/config";
import { interpolate } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/routing";
import type { Dictionary } from "@/lib/i18n/types";

// DLC：最新の追加コンテンツを1本だけ大きく訴求し、専用LPへ送る
type Props = {
  locale: Locale;
  dict: Dictionary;
  content: GameContent;
};

export default function DlcSection({ locale, dict, content }: Props) {
  const entry = getLatestDlc();
  const dlc = content.dlc[entry.slug];

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        title={dict.sections.dlc.title}
        caption={dict.sections.dlc.caption}
        moreLink={localePath(locale, "/eclipse/dlc")}
        moreLabel={dict.common.more}
      />

      <Link
        href={localePath(locale, `/eclipse/dlc/${entry.slug}`)}
        className="group mt-10 grid gap-8 border border-black/20 transition-colors hover:border-lime md:grid-cols-2"
      >
        {/* KVプレースホルダ（public/eclipse/dlc/ の画像に差し替え） */}
        <div className="flex aspect-video items-center justify-center bg-black/4 text-sm text-black">
          DLC KEY VISUAL
        </div>

        <div className="flex flex-col justify-center p-8">
          <p className="text-xs tracking-[0.3em] text-black">
            {interpolate(dict.dlc.releasedOn, {
              date: entry.releaseDate.replace(/-/g, "."),
            })}
          </p>
          <h3 className="mt-3 text-3xl font-bold text-black">{dlc.title}</h3>
          <p className="mt-3 text-black">{dlc.catchphrase}</p>
          <p className="mt-6 text-sm text-black">{dlc.summary}</p>
          <span className="mt-8 text-sm text-black transition-colors group-hover:text-purple">
            {dict.dlc.viewLp}
          </span>
        </div>
      </Link>
    </section>
  );
}
