// STORY（あらすじ・世界観）データ
export const story = {
  catchphrase: "陽は蝕まれ、世界は夜に沈んだ。",
  // トップのSTORYセクションで見せる導入
  intro: [
    "ここにあらすじの導入を書きます。",
    "ここにあらすじの導入を書きます。",
  ],
  // /game/story で続けて読ませる本文
  body: [
    "ここに本文を書きます。",
    "ここに本文を書きます。",
    "ここに本文を書きます。",
  ],
  // 世界観の補足（用語解説）
  terms: [
    { term: "蝕（しょく）", description: "ここに用語解説を書きます。" },
    { term: "回廊", description: "ここに用語解説を書きます。" },
    { term: "誓約者", description: "ここに用語解説を書きます。" },
  ],
} as const;
