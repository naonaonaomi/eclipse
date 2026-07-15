// DLC（追加コンテンツ）データ。詳細は専用LP /game/dlc/[slug] に展開する
export type Dlc = {
  slug: string;
  title: string;
  catchphrase: string;
  releaseDate: string; // YYYY-MM-DD
  price: string;
  summary: string;
  features: { title: string; description: string }[];
};

const dlcList: Dlc[] = [
  {
    slug: "twilight-corridor",
    title: "黄昏の回廊",
    catchphrase: "沈まぬ陽の向こう側へ。",
    releaseDate: "2026-07-10",
    price: "¥2,200（税込）",
    summary: "本編クリア後の物語を描く大型追加シナリオ。",
    features: [
      { title: "新シナリオ", description: "ここに訴求を書きます。" },
      { title: "新ボス", description: "ここに訴求を書きます。" },
      { title: "新武器種", description: "ここに訴求を書きます。" },
    ],
  },
  {
    slug: "crimson-oath",
    title: "紅蓮の誓約",
    catchphrase: "その刃は、誰のために。",
    releaseDate: "2026-03-19",
    price: "¥1,650（税込）",
    summary: "傭兵ガーランドを主役に据えた外伝シナリオ。",
    features: [
      { title: "外伝シナリオ", description: "ここに訴求を書きます。" },
      { title: "専用アクション", description: "ここに訴求を書きます。" },
    ],
  },
];

// 新しい順
export function getDlcList(): Dlc[] {
  return [...dlcList].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
}

// トップのDLCセクションで推す最新の1本
export function getLatestDlc(): Dlc {
  return getDlcList()[0];
}

export function getDlc(slug: string): Dlc | undefined {
  return dlcList.find((dlc) => dlc.slug === slug);
}

export function getDlcSlugs(): string[] {
  return dlcList.map((dlc) => dlc.slug);
}
