import CharacterCard from "@/components/game/CharacterCard";
import SectionHeading from "@/components/game/SectionHeading";
import { getCharacters } from "@/lib/game/characters";
import type { GameContent } from "@/lib/game/content/types";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";
import type { Dictionary } from "@/lib/i18n/types";

// CHARACTERS：主要キャラを横並びで紹介
type Props = {
  locale: Locale;
  dict: Dictionary;
  content: GameContent;
};

export default function CharactersSection({ locale, dict, content }: Props) {
  const entries = getCharacters();

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        title={dict.sections.characters.title}
        caption={dict.sections.characters.caption}
        moreLink={localePath(locale, "/game/characters")}
        moreLabel={dict.common.more}
      />

      <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {entries.map((entry) => (
          <CharacterCard
            key={entry.id}
            locale={locale}
            entry={entry}
            content={content.characters[entry.id]}
          />
        ))}
      </div>
    </section>
  );
}
