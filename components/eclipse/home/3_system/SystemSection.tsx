import SectionHeading from "@/components/eclipse/SectionHeading";
import type { GameContent } from "@/lib/eclipse/content/types";
import { getSystems } from "@/lib/eclipse/system/data";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";
import type { Dictionary } from "@/lib/i18n/types";

// SYSTEM：バトル・育成・探索を横並びで概観
type Props = {
  locale: Locale;
  dict: Dictionary;
  content: GameContent;
};

export default function SystemSection({ locale, dict, content }: Props) {
  const systems = getSystems();

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        title={dict.sections.system.title}
        caption={dict.sections.system.caption}
        moreLink={localePath(locale, "/eclipse/system")}
        moreLabel={dict.common.more}
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {systems.map((system) => (
          <article key={system.id} className="border border-ink-200">
            {/* スクショプレースホルダ（public/eclipse/system/ の画像に差し替え） */}
            <div className="flex aspect-video items-center justify-center bg-ink-100 text-sm text-ink-500">
              {system.title}
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-ink-900">
                {content.systems[system.id].heading}
              </h3>
              <p className="mt-3 text-sm text-ink-600">
                {content.systems[system.id].description[0]}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
