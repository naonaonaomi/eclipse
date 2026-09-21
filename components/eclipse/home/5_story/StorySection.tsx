import SectionHeading from "@/components/eclipse/SectionHeading";
import type { GameContent } from "@/lib/eclipse/content/types";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";
import type { Dictionary } from "@/lib/i18n/types";

// STORY：あらすじの導入だけ見せて続きは別ページへ
type Props = {
  locale: Locale;
  dict: Dictionary;
  content: GameContent;
};

export default function StorySection({ locale, dict, content }: Props) {
  const { story } = content;

  return (
    <section className="relative overflow-hidden bg-ink-100">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          title={dict.sections.story.title}
          caption={dict.sections.story.caption}
          moreLink={localePath(locale, "/eclipse/story")}
          moreLabel={dict.common.more}
        />

        <div className="mt-12 max-w-2xl">
          <p className="text-2xl font-bold leading-relaxed tracking-wide text-ink-900 sm:text-3xl">
            {story.catchphrase}
          </p>

          <div className="mt-8 space-y-4 leading-loose text-ink-600">
            {story.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
