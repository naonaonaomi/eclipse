// SYSTEM の骨格。訳文は lib/eclipse/content/*.ts の systems[id] にある
export type SystemEntry = {
  id: string;
  // 見出しに使うラテン表記。どの言語でも共通
  title: string;
};

const systemEntries: SystemEntry[] = [
  { id: "battle", title: "BATTLE" },
  { id: "growth", title: "GROWTH" },
  { id: "explore", title: "EXPLORE" },
];

export function getSystems(): SystemEntry[] {
  return systemEntries;
}
