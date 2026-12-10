// 検索結果やSNSの共有カードに出る文章。{title} はゲームの正式名に置き換わる
const messages = {
  homeTitle: "{title}｜架空ゲーム公式サイト", // 下層ページでは「ページ名 | 」の後ろに付く
  description: "記憶から生まれたデジタル生命体「Ghost」の事件を、C.S.B.特殊犯罪捜査部の捜査官として追うSFアクションアドベンチャー『{title}』公式サイト。※架空のゲームを題材にしたポートフォリオ作品です。",
  productsDescription: "『{title}』のゲーム本編と追加コンテンツの商品情報。対応機種ごとの価格と購入先を確認できます。※架空のゲームを題材にしたポートフォリオ作品です。",
  ogImageAlt: "架空ゲーム『{title}』のキービジュアル。高層ビルの屋上で身構えるC.S.B.の捜査官", // 共有カードの画像の説明
};

export type MetaMessages = typeof messages;

export default messages;
