// ABOUTセクションの文章。\n は改行の位置で、PCの幅だけで効く
const messages = {
  genre: "SFアクションアドベンチャー",
  paragraphs: [
    "人間とアンドロイドが共存する近未来。",
    "人々の記憶からデジタル生命体「Ghost」が生まれ、\n「Ghost」を起因としたサイバー犯罪・暴動・殺人が発生。",
    "プレイヤーはC.S.B.特殊犯罪捜査部の捜査官となり、\n捜査とアクションを繰り広げながら、武装した襲撃者を制圧します。",
    "捜査の先で待ち受けるのは、単なる犯罪事件ではありませんでした。",
  ],
};

export type AboutMessages = typeof messages;

export default messages;
