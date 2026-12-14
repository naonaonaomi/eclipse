import type { StatusMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  notFound: {
    label: "الصفحة غير موجودة",
    heading: "يبدو أن الصفحة التي تبحث عنها تحولت إلى Ghost",
    body: "ربما تغيّر الرابط أو حُذفت الصفحة. \nيُرجى البحث عنها من الصفحة الرئيسية.",
  },
  error: {
    label: "حدث خطأ",
    heading: "يبدو أن الذكاء الاصطناعي تجاهل الأوامر",
    body: "حدثت مشكلة مؤقتة. \nيُرجى المحاولة مرة أخرى بعد قليل.",
  },
  toTop: "العودة إلى الرئيسية",
} satisfies StatusMessages;

export default messages;
