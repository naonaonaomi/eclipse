// CHARACTERS の骨格。訳文は lib/eclipse/content/*.ts の characters[id] にある
export type CharacterEntry = {
  id: string;
  // ラテン表記。どの言語でも共通で使うロゴ的な文字
  reading: string;
};

const characterEntries: CharacterEntry[] = [
  { id: "reid", reading: "REID" },
  { id: "selia", reading: "SELIA" },
  { id: "garland", reading: "GARLAND" },
  { id: "noire", reading: "NOIRE" },
];

export function getCharacters(): CharacterEntry[] {
  return characterEntries;
}

export function getCharacterEntry(id: string): CharacterEntry | undefined {
  return characterEntries.find((entry) => entry.id === id);
}

export function getCharacterIds(): string[] {
  return characterEntries.map((entry) => entry.id);
}
