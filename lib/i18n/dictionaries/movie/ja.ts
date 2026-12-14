const messages = {
  trackLabel: "動画の一覧",
  scrollbarLabel: "動画一覧のスクロールバー",
  viewerOpen: "動画を開く",                                             // サムネイルを押すボタンの読み上げ。後ろに動画名が付く
  notice: "当サイトでは、動画は用意していません。\n申し訳ございません。", // ビューアーで SORRY の下に出す案内
};

export type MovieMessages = typeof messages;

export default messages;
