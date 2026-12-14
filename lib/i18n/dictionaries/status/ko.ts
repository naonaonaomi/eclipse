import type { StatusMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  notFound: {
    label: "페이지를 찾을 수 없습니다",
    heading: "찾으시는 페이지가 Ghost화된 것 같습니다",
    body: "URL이 변경되었거나 페이지가 삭제되었을 수 있습니다. \n번거로우시겠지만 TOP 페이지에서 찾아 주세요.",
  },
  error: {
    label: "오류가 발생했습니다",
    heading: "AI가 명령을 무시한 것 같습니다",
    body: "일시적인 문제가 발생했습니다. \n잠시 후 다시 시도해 주세요.",
  },
  toTop: "TOP으로 돌아가기",
} satisfies StatusMessages;

export default messages;
