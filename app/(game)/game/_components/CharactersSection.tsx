import CharacterCard from "@/components/game/CharacterCard";
import SectionHeading from "@/components/game/SectionHeading";
import { getCharacters } from "@/lib/game/characters";

// CHARACTERS：主要キャラを横並びで紹介
export default function CharactersSection() {
  const characters = getCharacters();

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        title="CHARACTERS"
        japanese="キャラクター"
        moreLink="/game/characters"
      />

      <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </section>
  );
}
