import type { StatusMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  notFound: {
    label: "Page not found",
    heading: "This page seems to have become a Ghost",
    body: "The URL may have changed, or the page may have been removed. \nPlease head back to the top page and try again.",
  },
  error: {
    label: "Something went wrong",
    heading: "The AI seems to have ignored its orders",
    body: "A temporary problem has occurred. \nPlease wait a moment and try again.",
  },
  toTop: "BACK TO TOP",
  retry: "TRY AGAIN",
} satisfies StatusMessages;

export default messages;
