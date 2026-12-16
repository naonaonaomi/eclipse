import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  carouselLabel: "最新消息",
  carouselRole: "輪播",
  trackLabel: "消息列表。可用左右方向鍵移動",
  scrollbarLabel: "消息的橫向捲動位置",
  filterLabel: "依分類篩選",
  allCategories: "全部",
  categories: {
    UPDATE: "更新",
    DLC:    "追加內容",
    INFO:   "公告",
    EVENT:  "活動與優惠",
  },
  states: {
    ended: "已結束",
  },
  status: "消息 {current} / {total}",
  viewerOpen: "放大文章",
  pageTitle: "最新消息",
  moreLink: "查看更多",
  resultStatus: "{category}：{count} 則",
  items: {
    "ver-1-2-echoes": {
      title: "Ver.1.2「ECHOES」正式推出",
      body: "新增全新區域、GHOSTLINK能力與拍照模式，並改善了戰鬥與操作手感。\n現已於所有支援平台推出。新區域將於通關本篇後開放。",
    },
    "dlc-fragments-of-you-date": {
      title: "追加劇情DLC「Fragments of You」確定於{year:+44}年{date:+44}推出",
      body: "圍繞失落記憶的追加劇情DLC，推出日期已確定。\n從有別於本篇的事件出發，展開關於Ghost的全新故事。",
      movieTitle: "追加劇情DLC「Fragments of You」推出日期公開預告片",
    },
    "ver-1-2-announce": {
      title: "Ver.1.2「ECHOES」預定{date:+18}推出",
      body: "新增全新區域、GHOSTLINK能力與拍照模式的免費更新，預定於{date:+18}推出。\n改善與調整內容將於推出時一併公布。",
      movieTitle: "Ver.1.2「ECHOES」更新預告片",
    },
    "dlc-fragments-of-you-reveal": {
      title: "追加劇情DLC「Fragments of You」發表",
      body: "追尋無主記憶的全新搜查即將展開。\n追加劇情DLC的推出日期將於日後公布。",
    },
    "event-steam-sale": {
      title: "Steam版遊戲本體 8折特賣（{date:+0}～{date:+13}）",
      body: "活動期間，Steam版遊戲本體曾以原價8折販售。",
    },
    "ver-1-1-2": {
      title: "Ver.1.1.2 正式推出",
      body: "修正了在部分情況下CORTEX解析結果無法顯示的問題。\n同時改善了部分區域的運作穩定性。",
    },
    "dlc-csb-field-colors": {
      title: "免費外觀DLC「C.S.B. FIELD COLORS」正式推出",
      body: "為搜查官夾克新增了全新配色。\n本DLC僅變更外觀，不影響能力值。",
    },
    "info-cortex-analysis": {
      title: "搜查環節介紹影片「CORTEX ANALYSIS」公開",
      body: "透過實機遊玩影片，介紹從蒐集證據到CORTEX解析行蹤與時序的過程。\n可一覽本作有別於戰鬥的搜查流程。",
      movieTitle: "搜查環節介紹「CORTEX ANALYSIS」",
    },
    "dlc-neon-veil-pack": {
      title: "外觀DLC「NEON VEIL PACK」正式推出",
      body: "新增以夜晚都市為意象的搜查官服裝與武器外觀。\n本DLC僅變更外觀，不影響戰鬥性能。",
    },
    "ver-1-1-1": {
      title: "Ver.1.1.1 正式推出",
      body: "修正了戰鬥中鎖定目標意外切換的問題。\n同時調整了CORTEX的結果顯示與地圖的目的地指引。",
    },
    "info-weapons-hacking": {
      title: "動作介紹影片「WEAPONS & HACKING」公開",
      body: "介紹刀刃近身戰、手槍射擊，以及對敵人與設備的駭入。\n可一睹本作串連攻擊、扭轉戰局的動作玩法。",
      movieTitle: "動作介紹「WEAPONS & HACKING」",
    },
    "ver-1-1": {
      title: "Ver.1.1 正式推出",
      body: "擴充了字幕大小與操作設定的選項。\n同時重新調整CORTEX的時序顯示，讓搜查中更容易掌握資訊。",
    },
    "ver-1-0-2": {
      title: "Ver.1.0.2 正式推出",
      body: "修正了前期部分任務無法繼續進行的問題。\n曾卡在該處的玩家，請於套用更新後再次嘗試。",
    },
    "ver-1-0-1": {
      title: "發售日更新 Ver.1.0.1 正式推出",
      body: "提升了運作穩定性，並修正部分文字與演出。\n開始遊玩前，請將遊戲更新至最新版本。",
    },
    "info-launch-trailer": {
      title: "上市預告片公開",
      body: "發售紀念影片現已公開，收錄追查Ghost相關事件的故事，以及結合刀刃、槍械與駭入的高速動作。",
      movieTitle: "上市預告片",
    },
    "info-launch": {
      title: "《ECLIPSE: GHOST AWAKENING》正式發售",
      body: "以C.S.B.搜查官身分挑戰Ghost事件的單人科幻動作冒險遊戲正式發售。\n請在搜查與高速戰鬥的盡頭，追尋隱藏於都市的真相。",
    },
  },
} satisfies NewsMessages;

export default messages;
