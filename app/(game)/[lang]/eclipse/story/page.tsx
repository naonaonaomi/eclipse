import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeading from "@/components/eclipse/PageHeading";
import { getGameContent } from "@/lib/eclipse/content";
import { gameSite } from "@/lib/eclipse/shared/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(
  props: PageProps<"/[lang]/eclipse/story">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return { title: `${dict.sections.story.title} | ${gameSite.title}` };
}

// /[lang]/eclipse/story：あらすじ・世界観
export default async function StoryPage(
  props: PageProps<"/[lang]/eclipse/story">,
) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);
  const { story } = content;

  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <PageHeading
        title={dict.sections.story.title}
        caption={dict.sections.story.caption}
      />

      <p className="mt-16 text-2xl font-bold leading-relaxed tracking-wide text-ink-900 sm:text-3xl">
        {story.catchphrase}
      </p>

      <div className="mt-10 space-y-6 leading-loose text-ink-600">
        {[...story.intro, ...story.body].map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {/* 世界観の補足 */}
      <section className="mt-24">
        <h2 className="text-sm tracking-[0.3em] text-ink-500">
          {dict.story.keywordsTitle}
        </h2>
        <dl className="mt-8 space-y-6">
          {story.terms.map((term) => (
            <div key={term.term} className="border-b border-ink-200 pb-6">
              <dt className="font-bold text-ink-800">{term.term}</dt>
              <dd className="mt-2 text-sm text-ink-600">{term.description}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
