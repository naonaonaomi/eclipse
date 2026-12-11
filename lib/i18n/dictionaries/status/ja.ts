// 404ページとエラーページの文章。\n は改行の位置で、PCの幅だけで効く
const messages = {
  notFound: {
    label: "ページが見つかりません", // タブと読み上げに使う名前
    heading: "お探しのページはGhost化したようです",
    body: "URLが変更されたか、ページが削除された可能性があります。\nお手数ですが、TOPページからお探しください。",
  },
  error: {
    label: "エラーが発生しました",
    heading: "AIが命令を無視したようです",
    body: "一時的な問題が発生しています。\n時間をおいてから、もう一度お試しください。",
  },
  toTop: "TOPへ戻る",
  retry: "もう一度読み込む",
};

export type StatusMessages = typeof messages;

export default messages;
