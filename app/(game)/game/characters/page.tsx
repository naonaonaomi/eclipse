import type { Metadata } from "next";
import CharacterCard from "@/components/game/CharacterCard";
import PageHeading from "@/components/game/PageHeading";
import { getCharacters } from "@/lib/game/characters";

export const metadata: Metadata = {
  title: "CHARACTERS | ECLIPSE 公式サイト",
  description: "ECLIPSE の登場人物紹介。",
};

// /game/characters：キャラクター一覧
export default function CharactersPage() {
  const characters = getCharacters();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading title="CHARACTERS" japanese="キャラクター" />

      <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </div>
  );
}
