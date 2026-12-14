import type { ProductsMessages } from "./ja";

const messages = {
  portfolioNotice: "لعبة خيالية غير متاحة للشراء.",
  pageTitle: "تفاصيل المنتجات",
  teaserLink: "تفاصيل المنتج",
  platformLabel: "اختر المنصة",
  game: { heading: "FULL GAME", subheading: "اللعبة الأساسية" },
  dlc: { heading: "DLC", subheading: "محتوى إضافي", note: "يتطلب استخدام DLC امتلاك اللعبة الأساسية على المنصة نفسها." },
  comingSoon: { heading: "COMING SOON", subheading: "إصدارات قادمة" },
  free: "مجاني",
  onSale: "متاح للشراء",
  upcoming: "قريبًا",
  availableSince: "متاح منذ {date}",
  upcomingOn: "يصدر في {date}",
  format: "نسخة رقمية",
  physical: "نسخة مادية",
  price: "{price} ين",
  taxIncluded: "شامل الضريبة",
  actionLabel: "{name}: {store}",
  details: "عرض التفاصيل",
  trailer: "مشاهدة العرض الدعائي",
  items: {
    "base-game":        { name: "ECLIPSE:\nGHOST AWAKENING" },
    "fragments-of-you": { name: "Fragments of You",          description: "تحقيق جديد يتتبع ذكريات بلا صاحب." },
    "neon-veil-pack":   { name: "NEON VEIL PACK",            description: "أزياء المحقق ومظاهر الأسلحة" },
    "csb-field-colors": { name: "C.S.B. FIELD COLORS",       description: "ألوان إضافية لسترة المحقق" },
  },
  stores: {
    nintendo:    "Nintendo eShop",
    playstation: "PlayStation Store",
    microsoft:   "Microsoft Store",
    steam:       "Steam",
  },
} satisfies ProductsMessages;

export default messages;
