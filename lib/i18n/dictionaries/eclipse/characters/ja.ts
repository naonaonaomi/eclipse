import type { CharacterSlug } from "@/lib/constants/eclipse-characters";

// 人物ごとの文章
type CharacterItem = {
  reading: string; // 名前の読み。空なら出さない
  text: string;    // 紹介文
};

// 並び順は lib/constants/eclipse-characters.ts に合わせる
const items: Record<CharacterSlug, CharacterItem> = {
  "su-arslan": {
    reading: "スー・アルスラン",
    text: "全身義体の身体を持つ、C.S.B.特殊犯罪捜査部の捜査官。Ghostの存在が明らかになるにつれ、法ではまだ定義できない事件に直面する。",
  },
  "celia-hart": {
    reading: "セリア・ハート",
    text: "C.S.B.所属の技師。義体の整備・修復に加え、制御系の異常解析を担うが、Ghostに関わる痕跡だけは、既知の技術では説明できない。",
  },
  "norman-keller": {
    reading: "ノーマン・ケラー",
    text: "Ghostを国家安全保障上の脅威と捉える、Aegis Directorateの作戦指揮官。義体化が進んだ時代に生身の身体を貫く、経験豊富な部隊長。",
  },
  "fiorella-sweet": {
    reading: "フィオレッラ・スウィート",
    text: "高度な機動力を持つ、Aegis Directorateの隊員。Ghostを巡る作戦でスーの前に現れる彼女は、敵か味方かを簡単には決めさせない。",
  },
  "ruth-cloud": {
    reading: "ルース・クラウド",
    text: "アンドロイドを保護する非合法の救済組織ECHOの代表。廃棄義体のリサイクル施設を隠れみのに、行き場を失った者たちを受け入れる。",
  },
  "miguel-tanner": {
    reading: "ミゲル・タナー",
    text: "街の片隅で、ごく普通の人間として暮らす男。その正体は、人類全体の無意識から生まれた最初のデジタル人格「ORIGIN」。自らが何者であるかを明かさずに生きている。",
  },
};

const messages = {
  listLabel: "登場人物の切り替え",
  noArt: "画像は準備中",
  items,
};

export type CharactersMessages = typeof messages;

export default messages;
