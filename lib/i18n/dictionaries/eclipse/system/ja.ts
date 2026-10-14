import type { SystemCardText, SystemSlug } from "@/lib/constants/eclipse-system";

// カードごとの分類・キャッチコピー・説明文。並び順は lib/constants/eclipse-system.ts に合わせる
const items: Record<SystemSlug, SystemCardText> = {
  "network-assault": {
    eyebrow: "ACTION / 戦闘",
    headline: "斬る。撃つ。駆ける。ハックする。",
    description: "捜査の先で立ちはだかる敵を、身体能力とネットワークの力で突破する。敵の義体や監視カメラ、セキュリティシステム、都市インフラへリアルタイムにハッキング。",
  },
  "ghost-link": {
    eyebrow: "ABILITY / 特殊能力",
    headline: "Ghostの力は、捜査と戦闘の可能性を大きく広げる。",
    description: "Aegisが極秘に開発した特殊デバイスを介し、Ghostと一時的に接続することで、その特殊能力を引き出す。",
  },
  "memory-trace": {
    eyebrow: "INVESTIGATION / 捜査",
    headline: "ひとつの手掛かりが、次の容疑者や新たな事件へと繋がっていく。",
    description: "Ghostや事件現場に残された記憶・感情・義体ログを辿り、事件の真相を解明する。現場検証、データ解析、証拠の収集、関係者への聞き込み。",
  },
  "cyberpunk-exploration": {
    eyebrow: "EXPLORATION / 探索",
    headline: "光に満ちた都市の、その裏側へ。",
    description: "巨大企業都市、空中都市、繁華街、廃棄区画、地下ネットワークなど、管理された都市の表と裏を探索する。捜査の過程で隠されたルートや施設、違法ネットワーク、事件に関する情報を発見し、都市に隠された真実へと近づいていく。",
  },
};

const messages = {
  items,
};

export type SystemMessages = typeof messages;

export default messages;
