import type { ProductsMessages } from "./ja";

const messages = {
  portfolioNotice: "虛構遊戲，無法購買。",
  pageTitle: "商品詳情",
  teaserLink: "商品詳情",
  platformLabel: "選擇平台",
  game: { heading: "FULL GAME", subheading: "遊戲本體" },
  dlc: { heading: "DLC", subheading: "追加內容", note: "使用DLC需擁有對應平台的遊戲本體。" },
  comingSoon: { heading: "COMING SOON", subheading: "即將推出" },
  free: "免費",
  onSale: "販售中",
  upcoming: "預定推出",
  availableSince: "{date} 推出",
  upcomingOn: "預定{date}推出",
  format: "下載版",
  physical: "實體版",
  price: "{price}日圓",
  taxIncluded: "含稅",
  actionLabel: "{name}：{store}",
  details: "查看詳情",
  trailer: "觀看預告片",
  items: {
    "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
    "fragments-of-you": { name: "Fragments of You",          description: "追尋無主記憶的全新搜查。" },
    "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "搜查官服裝與武器外觀" },
    "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "搜查官夾克的追加配色" },
  },
  stores: {
    nintendo:    "Nintendo eShop",
    playstation: "PlayStation Store",
    microsoft:   "Microsoft Store",
    steam:       "Steam",
  },
} satisfies ProductsMessages;

export default messages;
