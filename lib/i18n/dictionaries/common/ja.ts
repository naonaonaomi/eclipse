const messages = {
  language: "LANGUAGE",
  openMenu: "メニューを開く",
  closeMenu: "メニューを閉じる",
  mainNavigation: "メインナビゲーション", // メニューの読み上げ用の名前
  // 画像ビューアーの読み上げ用の名前
  imageViewer: {
    open: "画像を拡大する",
    hint: "クリックで拡大", // 拡大できる画像の上に出す案内
    tapHint: "タップで拡大",
  },
};

export type CommonMessages = typeof messages;

export default messages;
