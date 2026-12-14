import type { AboutMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  paragraphs: [
    "Un futuro cercano en el que humanos y androides coexisten.",
    "De los recuerdos de las personas nacen formas de vida digitales, los “Ghosts”, \ny con ellos se desatan ciberdelitos, disturbios y asesinatos.",
    "Como agente de la División de Crímenes Especiales del C.S.B., \ninvestiga los casos y combate para someter a atacantes armados.",
    "Pero lo que aguardaba al final de la investigación no era un simple caso criminal.",
  ],
} satisfies AboutMessages;

export default messages;
