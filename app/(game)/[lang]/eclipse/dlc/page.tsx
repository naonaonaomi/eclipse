import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeading from "@/components/eclipse/PageHeading";
import { getGameContent } from "@/lib/eclipse/content";
import { getDlcList } from "@/lib/eclipse/dlc/data";
import { gameSite } from "@/lib/eclipse/shared/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary, interpolate } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/routing";

export async function generateMetadata(
  props: PageProps<"/[lang]/eclipse/dlc">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return { title: `${dict.nav.dlc} | ${gameSite.title}` };
}

// /[lang]/eclipse/dlc：DLC一覧。各DLCの専用LPへ送る
export default async function DlcListPage(
  props: PageProps<"/[lang]/eclipse/dlc">,
) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);
  const entries = getDlcList();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading
        title={dict.sections.dlc.title}
        caption={dict.dlc.listCaption}
      />

      <div className="mt-12 flex flex-col gap-8">
        {entries.map((entry) => {
          const dlc = content.dlc[entry.slug];

          return (
            <Link
              key={entry.slug}
              href={localePath(lang, `/eclipse/dlc/${entry.slug}`)}
              className="group grid gap-8 border border-ink-200 transition-colors hover:border-primary-400 md:grid-cols-2"
            >
              {/* KVプレースホルダ（public/eclipse/dlc/ の画像に差し替え） */}
              <div className="flex aspect-video items-center justify-center bg-ink-100 text-sm text-ink-500">
                DLC KEY VISUAL
              </div>

              <div className="flex flex-col justify-center p-8">
                <p className="text-xs tracking-[0.3em] text-ink-500">
                  {interpolate(dict.dlc.releasedOn, {
                    date: entry.releaseDate.replace(/-/g, "."),
                  })}
                </p>
                <h2 className="mt-3 text-2xl font-bold text-ink-900">
                  {dlc.title}
                </h2>
                <p className="mt-3 text-ink-600">{dlc.catchphrase}</p>
                <p className="mt-6 text-sm text-ink-500">{dlc.summary}</p>
                <span className="mt-8 text-sm text-ink-700 transition-colors group-hover:text-accent-600">
                  {dict.dlc.viewLp}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
