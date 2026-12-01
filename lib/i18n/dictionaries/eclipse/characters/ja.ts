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
    text: "全身義体のC.S.B.特殊犯罪捜査部捜査官。Ghostの存在が明らかになるにつれ、法では定義できない事件に直面する。",
  },
  "celia-hart": {
    reading: "セリア・ハート",
    text: "C.S.B.所属の義体医。人体と機械に精通する医工学の専門家。Ghostの痕跡だけは既知の技術で説明できない。",
  },
  "norman-keller": {
    reading: "ノーマン・ケラー",
    text: "Ghostを国家安全保障上の脅威と捉えるAegis Directorateの作戦指揮官。義体化時代に生身を貫く部隊長。",
  },
  "fiorella-cloud": {
    reading: "フィオレッラ・クラウド",
    text: "高い機動力を持つAegis Directorateの隊員。Ghostを巡る作戦でスーの前に現れるが、敵か味方かは容易に判断できない。",
  },
  "ruth-sweet": {
    reading: "ルース・スウィート",
    text: "アンドロイドを保護する非合法救済組織ECHOの代表。廃棄義体の再生施設を隠れみのに、行き場を失った者たちを受け入れる。",
  },
  "miguel-tanner": {
    reading: "ミゲル・タナー",
    text: "街の片隅で普通の人間として暮らす男。その正体は最初のデジタル人格「ORIGIN」。自らの正体を明かさずに生きている。",
  },
};

const messages = {
  iconsLabel: "登場人物の一覧",
  noArt: "画像は準備中",
  items,
};

export type CharactersMessages = typeof messages;

export default messages;
