import type { ProductsMessages } from "./ja";

const messages = {
  portfolioNotice: "가상의 게임입니다. 구매할 수 없습니다.",
  pageTitle: "상품 상세",
  teaserLink: "상품 상세",
  platformLabel: "플랫폼 선택",
  game: { heading: "FULL GAME", subheading: "게임 본편" },
  dlc: { heading: "DLC", subheading: "추가 콘텐츠", note: "DLC를 이용하려면 지원 기종의 본편이 필요합니다." },
  comingSoon: { heading: "COMING SOON", subheading: "향후 배포" },
  free: "무료",
  onSale: "판매 중",
  upcoming: "배포 예정",
  availableSince: "{date} 배포",
  upcomingOn: "{date} 배포 예정",
  format: "다운로드 버전",
  physical: "패키지 버전",
  price: "{price}엔",
  taxIncluded: "세금 포함",
  actionLabel: "{name}: {store}",
  details: "자세히 보기",
  trailer: "트레일러 보기",
  items: {
    "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
    "fragments-of-you": { name: "Fragments of You",          description: "주인 없는 기억을 쫓는 새로운 수사." },
    "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "수사관 의상·무기 외형" },
    "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "수사관 재킷 추가 컬러" },
  },
  stores: {
    nintendo:    "닌텐도 e숍",
    playstation: "PlayStation Store",
    microsoft:   "Microsoft Store",
    steam:       "Steam",
  },
} satisfies ProductsMessages;

export default messages;
