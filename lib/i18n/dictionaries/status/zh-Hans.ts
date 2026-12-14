import type { StatusMessages } from "./ja";

const messages = {
  notFound: {
    label: "找不到页面",
    heading: "您访问的页面似乎已Ghost化",
    body: "URL可能已变更，或页面已被删除。\n烦请从首页重新查找。",
  },
  error: {
    label: "发生错误",
    heading: "AI似乎无视了指令",
    body: "出现了暂时性的问题。\n请稍后再试。",
  },
  toTop: "返回首页",
} satisfies StatusMessages;

export default messages;
