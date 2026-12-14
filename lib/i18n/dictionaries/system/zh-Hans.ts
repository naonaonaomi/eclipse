import type { SystemMessages } from "./ja";

const messages = {
  tagline: ["战斗，搜查，", "直抵案件真相"],
  intro: "作为C.S.B.特殊犯罪搜查部的搜查官，追查与Ghost有关的案件。\n高速动作与搜查交织的单人科幻动作冒险游戏。",
  combat: {
    label: "战斗",
    features: {
      weapons: {
        label: "武器",
        text: "近战时以利刃斩入敌阵，对远处的敌人则用手枪迎击。根据敌人的距离与动作灵活切换，让攻击如行云流水般衔接。",
        imageAlt: "货运场内，搜查官挥出利刃的同时，用手枪向机械兵射击。",
      },
      hacking: {
        label: "黑客入侵",
        text: "接入周围的设备与敌人的义体，创造进攻良机。看准目标，把转瞬即逝的破绽化为连击。",
        imageAlt: "搜查官的终端上显示着监控摄像头与门锁。",
      },
      ghostlink: {
        label: "幽灵链接",
        text: "通过特殊装置与Ghost暂时连接，引出其能力。将超越肉体极限的力量与武器相结合，打出专属于你的连携。",
        imageAlt: "与Ghost相连的搜查官手臂上，紫色光芒流窜而过。",
      },
    },
  },
  investigation: {
    label: "搜查",
    worldLabel: "世界",
    lead: "从繁华街区到非法倾倒区，再到地下网络。\n追寻案件线索，探索由AI管理的都市。\n发现隐藏的路径、设施与非法网络，从残留在街头的记忆中逼近真相。",
    scenesLabel: "选择都市探索图片",
    scenes: {
      sky: {
        name: "空中都市",
        imageAlt: "细长的连廊桥连接着漂浮在云端之上的都市。",
      },
      reservoir: {
        name: "淹没的设施",
        imageAlt: "一条带扶手的通道横穿沉入水中的旧设施内部。",
      },
      outpost: {
        name: "荒野据点",
        imageAlt: "夕阳映照的山脚下，太阳能板与低矮的建筑一字排开。",
      },
      glacier: {
        name: "冰川吊桥",
        imageAlt: "雪山的冰谷之上，架着一座通往对岸设施的吊桥。",
      },
      facility: {
        name: "设施内部",
        imageAlt: "环绕巨大立柱的设施内部，通道与阶梯纵横交错。",
      },
    },
  },
  cortex: {
    label: "解析AI",
    imageAlt: "搜查官将终端接上义体的手臂，调查残留的记录。",
    paragraphs: [
      "综合解析AI“CORTEX”协助解析收集到的证据，将人物行踪与案件时间线可视化。",
      "是追查记录中的矛盾，还是前往新的地点？\n解读解析结果，锁定下一个搜查目标。",
    ],
  },
} satisfies SystemMessages;

export default messages;
