import type { CitySceneSlug, CitySceneText, CombatFeatureText, CombatSlug } from "@/lib/constants/eclipse-system";

// 戦闘の要素ごとの文章。並び順は lib/constants/eclipse-system.ts に合わせる
const features: Record<CombatSlug, CombatFeatureText> = {
  weapons: {
    label: "武器",
    text: "接近戦ではブレードで斬り込み、離れた敵にはハンドガンで応戦。敵の間合いや動きに合わせて使い分け、流れるように攻撃をつなげ。",
    imageAlt: "街路を滑りながら、捜査官がドローンにハンドガンを向ける。",
  },
  hacking: {
    label: "ハッキング",
    text: "周囲の設備や敵の義体へアクセスし、攻撃の好機をつくり出す。狙う対象を見極め、生まれた一瞬の隙を連撃につなげる。",
    imageAlt: "捜査官の端末に監視カメラと扉のロックが表示される。",
  },
  ghostlink: {
    label: "ゴーストリンク",
    text: "特殊デバイスを介してGhostと一時的に接続し、その能力を引き出す。身体能力を超える力を武器と組み合わせ、自分ならではの連携が可能。",
    imageAlt: "Ghostとつながった捜査官の腕に、紫の光が走る。",
  },
};

// 都市の風景ごとの文章。並び順は lib/constants/eclipse-system.ts に合わせる
const scenes: Record<CitySceneSlug, CitySceneText> = {
  sky: {
    name: "空中都市",
    imageAlt: "雲の上に浮かぶ都市を、細い連絡橋が結んでいる。",
  },
  reservoir: {
    name: "水没した施設",
    imageAlt: "水に沈んだ古い施設の中を、手すりの付いた通路が渡っている。",
  },
  outpost: {
    name: "荒野の拠点",
    imageAlt: "夕日に染まる山のふもとに、太陽光パネルと低い建物が並んでいる。",
  },
  glacier: {
    name: "氷河のつり橋",
    imageAlt: "雪山の氷の谷に、対岸の施設へ続くつり橋が架かっている。",
  },
  facility: {
    name: "施設内部",
    imageAlt: "巨大な柱を囲む施設の内部に、通路と階段が巡らされている。",
  },
};

// 文章の中の \n は改行の位置で、PCの幅だけで効く
const messages = {
  tagline: ["戦い、捜査し、", "事件の真相へ"], // スマホでは 1 要素が 1 行になる。最後の要素にライムの線を引く
  intro: "C.S.B.特殊犯罪捜査部の捜査官として、Ghostが関わる事件を追う。\n高速アクションと捜査が交差する、シングルプレイのSFアクションアドベンチャー。",
  combat: {
    label: "戦闘",
    features,
  },
  investigation: {
    label: "捜査",
    worldLabel: "ワールド",
    lead: "繁華街から違法廃棄区画、地下ネットワークへ。\n事件の手掛かりを追い、AIに管理された都市を探索する。\n隠された経路や施設、違法ネットワークを発見し、街に残された記憶から真相に近づこう。",
    scenesLabel: "都市探索の画像を選択",
    scenes,
  },
  cortex: {
    label: "コーテックス",
    imageAlt: "捜査官が端末を義体の腕につなぎ、残された記録を調べている。",
    paragraphs: [
      "統合解析AI「CORTEX」が、収集した証拠の解析を支援。\n人物の足取りや事件の時系列を可視化する。",
      "記録の矛盾を追うか、新たに浮かんだ場所へ向かうか。\n解析結果を読み解き、次の捜査対象を見定めよう。",
    ],
  },
  // 仮置きの紹介カード「COMBAT DRIVE」
  showcase: {
    imagesLabel: "画像の切り替え",
    imageLabel: "画像 {current} / {total}", // {current} と {total} は数字に置き換わる
    eyebrow: "ACTION / 戦闘",
    headline: "斬る、撃つ、駆ける、ハックする",
    description: "敵の義体から都市インフラまで、あらゆるシステムをリアルタイムにハックし、立ちはだかる敵を突破する。",
  },
};

export type SystemMessages = typeof messages;

export default messages;
