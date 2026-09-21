import type { GameContent } from "./types";

// 日本語コンテンツ。キーは lib/eclipse/*.ts の slug / id と対応する
export const jaContent: GameContent = {
  news: {
    "version-1-2-update": {
      title: "Version 1.2 アップデート配信のお知らせ",
      summary: "新エリア「黄昏の回廊」と新スキルツリーを追加しました。",
      body: ["ここに本文を書きます。", "ここに本文を書きます。"],
    },
    "summer-event-2026": {
      title: "夏季限定イベント「灼陽祭」開催",
      summary: "期間限定クエストと報酬が登場します。",
      body: ["ここに本文を書きます。"],
    },
    "maintenance-2026-06-24": {
      title: "定期メンテナンス実施のお知らせ",
      summary: "サーバー安定化のためメンテナンスを実施します。",
      body: ["ここに本文を書きます。"],
    },
  },

  characters: {
    reid: {
      name: "レイド",
      role: "主人公",
      catchphrase: "この蝕は、俺が終わらせる。",
      description: ["ここに紹介文を書きます。", "ここに紹介文を書きます。"],
      cv: "CV. ここに名前",
    },
    selia: {
      name: "セリア",
      role: "導き手",
      catchphrase: "夜が明けるまで、そばにいます。",
      description: ["ここに紹介文を書きます。"],
      cv: "CV. ここに名前",
    },
    garland: {
      name: "ガーランド",
      role: "傭兵",
      catchphrase: "報酬分は働くさ。",
      description: ["ここに紹介文を書きます。"],
      cv: "CV. ここに名前",
    },
    noire: {
      name: "ノワール",
      role: "謎の少女",
      catchphrase: "……あなたも、蝕まれているのね。",
      description: ["ここに紹介文を書きます。"],
      cv: "CV. ここに名前",
    },
  },

  dlc: {
    "twilight-corridor": {
      title: "黄昏の回廊",
      catchphrase: "沈まぬ陽の向こう側へ。",
      summary: "本編クリア後の物語を描く大型追加シナリオ。",
      price: "¥2,200（税込）",
      features: [
        { title: "新シナリオ", description: "ここに訴求を書きます。" },
        { title: "新ボス", description: "ここに訴求を書きます。" },
        { title: "新武器種", description: "ここに訴求を書きます。" },
      ],
    },
    "crimson-oath": {
      title: "紅蓮の誓約",
      catchphrase: "その刃は、誰のために。",
      summary: "傭兵ガーランドを主役に据えた外伝シナリオ。",
      price: "¥1,650（税込）",
      features: [
        { title: "外伝シナリオ", description: "ここに訴求を書きます。" },
        { title: "専用アクション", description: "ここに訴求を書きます。" },
      ],
    },
  },

  movies: {
    "pv-03": {
      title: "第3弾PV「黄昏の回廊」",
      description: "ここに説明を書きます。",
    },
    "pv-02": {
      title: "第2弾PV「戦いの果てに」",
      description: "ここに説明を書きます。",
    },
    "pv-01": {
      title: "ティザーPV",
      description: "ここに説明を書きます。",
    },
  },

  products: {
    standard: {
      edition: "通常版",
      price: "¥7,920（税込）",
      summary: "本編をあそぶための基本パッケージ。",
      contents: ["ゲーム本編"],
    },
    deluxe: {
      edition: "デラックス版",
      price: "¥10,780（税込）",
      summary: "本編に加えて追加コンテンツと特典を同梱。",
      contents: ["ゲーム本編", "DLC「黄昏の回廊」", "デジタルサウンドトラック"],
    },
    collectors: {
      edition: "コレクターズエディション",
      price: "¥19,800（税込）",
      summary: "設定資料集やフィギュアを含む限定パッケージ。",
      contents: [
        "ゲーム本編",
        "DLC「黄昏の回廊」",
        "デジタルサウンドトラック",
        "設定資料集（128P）",
        "アクリルスタンド",
      ],
    },
  },

  systems: {
    battle: {
      heading: "バトル",
      description: ["ここに説明を書きます。", "ここに説明を書きます。"],
    },
    growth: {
      heading: "育成",
      description: ["ここに説明を書きます。"],
    },
    explore: {
      heading: "探索",
      description: ["ここに説明を書きます。"],
    },
  },

  story: {
    catchphrase: "陽は蝕まれ、世界は夜に沈んだ。",
    intro: ["ここにあらすじの導入を書きます。", "ここにあらすじの導入を書きます。"],
    body: ["ここに本文を書きます。", "ここに本文を書きます。", "ここに本文を書きます。"],
    terms: [
      { term: "蝕（しょく）", description: "ここに用語解説を書きます。" },
      { term: "回廊", description: "ここに用語解説を書きます。" },
      { term: "誓約者", description: "ここに用語解説を書きます。" },
    ],
  },

  support: {
    faqs: {
      "save-data": {
        question: "セーブデータは引き継げますか？",
        answer: "ここに回答を書きます。",
      },
      "dlc-standalone": {
        question: "DLCは単体で購入できますか？",
        answer: "ここに回答を書きます。",
      },
      online: {
        question: "オンライン接続は必須ですか？",
        answer: "ここに回答を書きます。",
      },
    },
    specLabels: {
      os: "OS",
      cpu: "CPU",
      memory: "メモリ",
      gpu: "グラフィック",
      storage: "ストレージ",
    },
    seriesTitles: {
      "eclipse-1": "ECLIPSE",
      "eclipse-2": "ECLIPSE II ‐ 蒼の残響 ‐",
      "eclipse-origin": "ECLIPSE ORIGIN",
    },
  },
};
