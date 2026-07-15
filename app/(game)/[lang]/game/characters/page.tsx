import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CharacterCard from "@/components/game/CharacterCard";
import PageHeading from "@/components/game/PageHeading";
import { getCharacters } from "@/lib/game/characters";
import { getGameContent } from "@/lib/game/content";
import { gameSite } from "@/lib/game/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(
  props: PageProps<"/[lang]/game/characters">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return { title: `${dict.sections.characters.title} | ${gameSite.title}` };
}

// /[lang]/game/characters：キャラクター一覧
export default async function CharactersPage(
  props: PageProps<"/[lang]/game/characters">,
) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);
  const entries = getCharacters();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading
        title={dict.sections.characters.title}
        caption={dict.sections.characters.caption}
      />

      <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {entries.map((entry) => (
          <CharacterCard
            key={entry.id}
            locale={lang}
            entry={entry}
            content={content.characters[entry.id]}
          />
        ))}
      </div>
    </div>
  );
}
