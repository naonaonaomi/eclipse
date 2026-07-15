// CHARACTERS（登場人物）データ
export type Character = {
  id: string;
  name: string;
  reading: string;
  role: string;
  catchphrase: string;
  description: string[];
  cv: string;
};

const characters: Character[] = [
  {
    id: "reid",
    name: "レイド",
    reading: "REID",
    role: "主人公",
    catchphrase: "この蝕は、俺が終わらせる。",
    description: ["ここに紹介文を書きます。", "ここに紹介文を書きます。"],
    cv: "CV. ここに名前",
  },
  {
    id: "selia",
    name: "セリア",
    reading: "SELIA",
    role: "導き手",
    catchphrase: "夜が明けるまで、そばにいます。",
    description: ["ここに紹介文を書きます。"],
    cv: "CV. ここに名前",
  },
  {
    id: "garland",
    name: "ガーランド",
    reading: "GARLAND",
    role: "傭兵",
    catchphrase: "報酬分は働くさ。",
    description: ["ここに紹介文を書きます。"],
    cv: "CV. ここに名前",
  },
  {
    id: "noire",
    name: "ノワール",
    reading: "NOIRE",
    role: "謎の少女",
    catchphrase: "……あなたも、蝕まれているのね。",
    description: ["ここに紹介文を書きます。"],
    cv: "CV. ここに名前",
  },
];

export function getCharacters(): Character[] {
  return characters;
}

export function getCharacter(id: string): Character | undefined {
  return characters.find((character) => character.id === id);
}

export function getCharacterIds(): string[] {
  return characters.map((character) => character.id);
}
