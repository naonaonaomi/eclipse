import type { StatusMessages } from "./ja";

const messages = {
  notFound: {
    label: "找不到頁面",
    heading: "您尋找的頁面似乎已Ghost化",
    body: "網址可能已變更，或頁面已遭刪除。\n煩請從首頁重新尋找。",
  },
  error: {
    label: "發生錯誤",
    heading: "AI似乎無視了指令",
    body: "目前發生暫時性問題。\n請稍後再試一次。",
  },
  toTop: "返回首頁",
} satisfies StatusMessages;

export default messages;
