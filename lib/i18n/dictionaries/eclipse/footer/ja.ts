// フッターの文章
const messages = {
  release: "{date}発売",            // {date} は発売日に置き換わる
  genre: "SFアクションアドベンチャー｜1人用",
  platforms: "対応機種",            // 後ろに対応機種のロゴが並ぶ
  navLabel: "フッターナビゲーション",
  toTop: "ページ上部へ",
  // 架空のサイトであることを伝える注意書き
  notices: [
    "本サイトは、架空のゲームを題材にしたポートフォリオ作品です。掲載されているゲーム、更新情報、商品は実在しません。",
    "掲載画像はすべて生成AIを用いて制作したイメージであり、実際のゲーム画面ではありません。",
  ],
};

export type FooterMessages = typeof messages;

export default messages;
