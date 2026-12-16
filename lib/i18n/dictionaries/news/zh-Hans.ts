import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  carouselLabel: "最新资讯",
  carouselRole: "轮播",
  trackLabel: "资讯列表。可用左右方向键移动",
  scrollbarLabel: "资讯的横向滚动位置",
  filterLabel: "按分类筛选",
  allCategories: "全部",
  categories: {
    UPDATE: "更新",
    DLC:    "追加内容",
    INFO:   "公告",
    EVENT:  "活动与促销",
  },
  states: {
    ended: "已结束",
  },
  status: "资讯 {current} / {total}",
  viewerOpen: "放大文章",
  pageTitle: "最新资讯",
  moreLink: "查看更多",
  resultStatus: "{category}：{count} 条",
  items: {
    "ver-1-2-echoes": {
      title: "Ver.1.2“ECHOES”现已上线",
      body: "新增区域、GHOSTLINK能力与拍照模式，并改善了战斗与操作手感。\n全平台现已上线。新区域将在通关主线后开放。",
    },
    "dlc-fragments-of-you-date": {
      title: "追加剧情DLC“Fragments of You”定于{year:+44}年{date:+44}上线",
      body: "围绕失落记忆展开的追加剧情DLC上线日期已确定。\n从一起不同于主线的案件出发，围绕Ghost的全新故事就此展开。",
      movieTitle: "追加剧情DLC“Fragments of You”上线日期公布预告片",
    },
    "ver-1-2-announce": {
      title: "Ver.1.2“ECHOES”预定{date:+18}上线",
      body: "新增区域、GHOSTLINK能力与拍照模式的免费更新预定于{date:+18}上线。\n改善与调整内容将在上线时一并公布。",
      movieTitle: "Ver.1.2“ECHOES”更新预告片",
    },
    "dlc-fragments-of-you-reveal": {
      title: "追加剧情DLC“Fragments of You”公布",
      body: "追寻无主记忆的全新搜查即将展开。\n追加剧情DLC的上线日期将于日后公布。",
    },
    "event-steam-sale": {
      title: "Steam版游戏本体8折特惠（{date:+0}～{date:+13}）",
      body: "活动期间，Steam版游戏本体曾以原价8折销售。",
    },
    "ver-1-1-2": {
      title: "Ver.1.1.2 现已上线",
      body: "修复了部分情况下CORTEX解析结果无法显示的问题。\n同时改善了部分区域的运行稳定性。",
    },
    "dlc-csb-field-colors": {
      title: "免费外观DLC“C.S.B. FIELD COLORS”现已上线",
      body: "为搜查官夹克新增了多种配色。\n本DLC仅改变外观，不影响能力值。",
    },
    "info-cortex-analysis": {
      title: "搜查环节介绍视频“CORTEX ANALYSIS”公开",
      body: "通过实机视频，介绍从收集证据到CORTEX解析行踪与时间线的全过程。\n可一览本作有别于战斗的搜查流程。",
      movieTitle: "搜查环节介绍“CORTEX ANALYSIS”",
    },
    "dlc-neon-veil-pack": {
      title: "外观DLC“NEON VEIL PACK”现已上线",
      body: "新增以夜晚都市为主题的搜查官服装与武器外观。\n本DLC仅改变外观，不影响战斗性能。",
    },
    "ver-1-1-1": {
      title: "Ver.1.1.1 现已上线",
      body: "修复了战斗中锁定目标意外切换的问题。\n同时调整了CORTEX的结果显示与地图的目的地指引。",
    },
    "info-weapons-hacking": {
      title: "动作介绍视频“WEAPONS & HACKING”公开",
      body: "介绍利刃近战、手枪射击，以及对敌人和设备的黑客入侵。\n可一览本作以连续攻击打开战局的动作玩法。",
      movieTitle: "动作介绍“WEAPONS & HACKING”",
    },
    "ver-1-1": {
      title: "Ver.1.1 现已上线",
      body: "扩充了字幕大小与操作设置的选项。\n同时重新设计了CORTEX的时间线显示，让搜查中的信息更易追踪。",
    },
    "ver-1-0-2": {
      title: "Ver.1.0.2 现已上线",
      body: "修复了前期部分任务无法推进的问题。\n曾在该处卡住的玩家，请在更新后重新尝试。",
    },
    "ver-1-0-1": {
      title: "首日更新 Ver.1.0.1 现已上线",
      body: "提升了运行稳定性，并修正了部分文本与演出。\n开始游戏前，请将游戏更新至最新版本。",
    },
    "info-launch-trailer": {
      title: "发售预告片公开",
      body: "发售纪念视频现已公开，收录了追查Ghost相关案件的故事，以及融合利刃、枪械与黑客入侵的高速动作。",
      movieTitle: "发售预告片",
    },
    "info-launch": {
      title: "《ECLIPSE: GHOST AWAKENING》正式发售",
      body: "以C.S.B.搜查官的身份挑战Ghost案件的单人科幻动作冒险游戏现已发售。\n在搜查与高速战斗的尽头，追寻隐藏于都市中的真相吧。",
    },
  },
} satisfies NewsMessages;

export default messages;
