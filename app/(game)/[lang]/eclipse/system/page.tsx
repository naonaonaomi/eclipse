import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeading from "@/components/eclipse/PageHeading";
import { getGameContent } from "@/lib/eclipse/content";
import { gameSite } from "@/lib/eclipse/shared/site";
import { getSystems } from "@/lib/eclipse/system/data";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(
  props: PageProps<"/[lang]/eclipse/system">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return { title: `${dict.sections.system.title} | ${gameSite.title}` };
}

// /[lang]/eclipse/system：ゲームシステム詳細
export default async function SystemPage(
  props: PageProps<"/[lang]/eclipse/system">,
) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);
  const systems = getSystems();

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <PageHeading
        title={dict.sections.system.title}
        caption={dict.sections.system.caption}
      />

      <div className="mt-16 flex flex-col gap-20">
        {systems.map((system, index) => (
          <section
            key={system.id}
            className="grid items-center gap-10 md:grid-cols-2"
          >
            {/* スクショプレースホルダ。奇数番目は画像を逆側に置いて交互配置にする */}
            <div
              className={`flex aspect-video items-center justify-center bg-ink-100 text-sm text-ink-500 ${
                index % 2 === 1 ? "md:order-2" : ""
              }`}
            >
              {system.title}
            </div>

            <div>
              <p className="text-xs tracking-[0.3em] text-ink-500">
                {system.title}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-ink-900">
                {content.systems[system.id].heading}
              </h2>
              <div className="mt-6 space-y-4 leading-loose text-ink-600">
                {content.systems[system.id].description.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
