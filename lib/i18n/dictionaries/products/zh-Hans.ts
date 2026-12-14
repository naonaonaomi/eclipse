import type { ProductsMessages } from "./ja";

const messages = {
  portfolioNotice: "虚构游戏，无法购买。",
  pageTitle: "商品详情",
  teaserLink: "商品详情",
  platformLabel: "选择平台",
  game: { heading: "FULL GAME", subheading: "游戏本体" },
  dlc: { heading: "DLC", subheading: "追加内容", note: "使用DLC需要对应平台的游戏本体。" },
  comingSoon: { heading: "COMING SOON", subheading: "即将推出" },
  free: "免费",
  onSale: "发售中",
  upcoming: "即将上线",
  availableSince: "{date} 上线",
  upcomingOn: "{date} 预定上线",
  format: "下载版",
  physical: "实体版",
  price: "{price}日元",
  taxIncluded: "含税",
  actionLabel: "{name}：{store}",
  details: "查看详情",
  trailer: "观看预告片",
  items: {
    "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
    "fragments-of-you": { name: "Fragments of You",          description: "追寻无主记忆的全新搜查。" },
    "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "搜查官服装与武器外观" },
    "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "搜查官夹克的追加配色" },
  },
  stores: {
    nintendo:    "Nintendo eShop",
    playstation: "PlayStation Store",
    microsoft:   "Microsoft Store",
    steam:       "Steam",
  },
} satisfies ProductsMessages;

export default messages;
