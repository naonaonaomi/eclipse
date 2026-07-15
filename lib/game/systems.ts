// SYSTEM（ゲームシステム）データ
export type GameSystem = {
  id: string;
  title: string;
  heading: string;
  description: string[];
};

const systems: GameSystem[] = [
  {
    id: "battle",
    title: "BATTLE",
    heading: "バトル",
    description: ["ここに説明を書きます。", "ここに説明を書きます。"],
  },
  {
    id: "growth",
    title: "GROWTH",
    heading: "育成",
    description: ["ここに説明を書きます。"],
  },
  {
    id: "explore",
    title: "EXPLORE",
    heading: "探索",
    description: ["ここに説明を書きます。"],
  },
];

export function getSystems(): GameSystem[] {
  return systems;
}
