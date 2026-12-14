import type { AboutMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  paragraphs: [
    "Niedaleka przyszłość, w której ludzie i androidy żyją obok siebie.",
    "Z ludzkich wspomnień rodzą się cyfrowe formy życia – „Ghost”, \na za ich sprawą wybuchają cyberprzestępstwa, zamieszki i morderstwa.",
    "Wcielasz się w śledczego Wydziału ds. Przestępstw Specjalnych C.S.B.: \nprowadzisz dochodzenia i w walce obezwładniasz uzbrojonych napastników.",
    "Na końcu śledztwa czekało jednak coś więcej niż zwykła zbrodnia.",
  ],
} satisfies AboutMessages;

export default messages;
