import type { AboutMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  paragraphs: [
    "인간과 안드로이드가 공존하는 근미래.",
    "사람들의 기억에서 디지털 생명체 ‘Ghost’가 탄생하고, \nGhost에서 비롯된 사이버 범죄·폭동·살인이 발생.",
    "플레이어는 C.S.B. 특수범죄수사부의 수사관이 되어, \n수사와 액션을 펼치며 무장한 습격자를 제압합니다.",
    "하지만 수사 끝에 기다리고 있던 것은 단순한 범죄 사건이 아니었습니다.",
  ],
} satisfies AboutMessages;

export default messages;
