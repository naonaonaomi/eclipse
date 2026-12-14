import type { SystemMessages } from "./ja";

const messages = {
  tagline: ["戰鬥、搜查，", "直抵事件真相"],
  intro: "身為C.S.B.特殊犯罪搜查部的搜查官，追查與Ghost有關的事件。\n高速動作與搜查交織的單人科幻動作冒險遊戲。",
  combat: {
    label: "戰鬥",
    features: {
      weapons: {
        label: "武器",
        text: "近身以刀刃斬入，遠處的敵人則以手槍迎擊。依敵人的距離與動向靈活切換，行雲流水地串連攻擊。",
        imageAlt: "貨櫃場中，搜查官揮出刀刃，同時以手槍射擊機械兵。",
      },
      hacking: {
        label: "駭入",
        text: "入侵周遭設備與敵人的義體，創造進攻良機。看準目標，將瞬間的破綻化為連擊。",
        imageAlt: "搜查官的終端機上顯示著監視攝影機與門鎖。",
      },
      ghostlink: {
        label: "幽靈連結",
        text: "透過特殊裝置與Ghost暫時連線，引出其能力。將超越肉體極限的力量與武器結合，打出專屬於你的連攜。",
        imageAlt: "與Ghost連結的搜查官手臂上，竄過紫色光芒。",
      },
    },
  },
  investigation: {
    label: "搜查",
    worldLabel: "世界",
    lead: "從鬧區到非法棄置區，再到地下網路。\n追尋事件線索，探索由AI管理的都市。\n發現隱藏的路徑、設施與非法網路，從城市殘留的記憶中逼近真相。",
    scenesLabel: "選擇都市探索圖片",
    scenes: {
      sky: {
        name: "空中都市",
        imageAlt: "浮在雲端之上的都市，由細長的連絡橋相連。",
      },
      reservoir: {
        name: "淹沒的設施",
        imageAlt: "沉入水中的老舊設施內，橫跨著設有扶手的通道。",
      },
      outpost: {
        name: "荒野據點",
        imageAlt: "夕陽映照的山腳下，太陽能板與低矮建築並列。",
      },
      glacier: {
        name: "冰河吊橋",
        imageAlt: "雪山的冰谷上，架著通往對岸設施的吊橋。",
      },
      facility: {
        name: "設施內部",
        imageAlt: "環繞巨大支柱的設施內部，通道與階梯四處延伸。",
      },
    },
  },
  cortex: {
    label: "柯特克斯",
    imageAlt: "搜查官將終端機接上義體手臂，調查殘留的紀錄。",
    paragraphs: [
      "整合解析AI「CORTEX」協助解析蒐集到的證據，將人物行蹤與事件時序視覺化。",
      "要追查紀錄中的矛盾，還是前往新的地點？\n解讀解析結果，鎖定下一個搜查目標。",
    ],
  },
} satisfies SystemMessages;

export default messages;
