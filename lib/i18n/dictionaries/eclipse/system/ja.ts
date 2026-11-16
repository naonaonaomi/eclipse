import type { SystemCardText, SystemSlug } from "@/lib/constants/eclipse-system";

// カードごとの分類・キャッチコピー・説明文。並び順は lib/constants/eclipse-system.ts に合わせる
const items: Record<SystemSlug, SystemCardText> = {
  "network-assault": {
    eyebrow: "ACTION / 戦闘",
    headline: "斬る、撃つ、駆ける、ハックする",
    description: "敵の義体から都市インフラまで、あらゆるシステムをリアルタイムにハックし、立ちはだかる敵を突破する。",
  },
  "ghost-link": {
    eyebrow: "ABILITY / 特殊能力",
    headline: "新たな力を呼び覚ます",
    description: "特殊デバイスを通じてGhostとリンクし、常識を覆す力が、捜査と戦闘に新たな可能性をもたらす。"
  },
  "memory-trace": {
    eyebrow: "INVESTIGATION / 捜査",
    headline: "ひとつの手掛かりが、次の新たな事件へ",
    description: "Ghostや事件現場に残された記憶・感情・義体ログを辿り、事件の真相に迫る。",
  },
  "cyberpunk-exploration": {
    eyebrow: "EXPLORATION / 探索",
    headline: "光に満ちた都市の、その裏側へ",
    description: "巨大企業都市、空中都市、繁華街、廃棄区画、違法地下ネットワークなど、都市の表と裏を探索する。",
  },
};

const messages = {
  imagesLabel: "画像の切り替え",
  imageLabel: "画像 {current} / {total}", // {current} と {total} は数字に置き換わる
  items,
};

export type SystemMessages = typeof messages;

export default messages;
