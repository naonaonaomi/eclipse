import type { AboutMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  paragraphs: [
    "Um futuro próximo em que humanos e androides convivem.",
    "Das memórias das pessoas nascem formas de vida digitais, os “Ghosts”, \ne com eles surgem crimes cibernéticos, revoltas e assassinatos.",
    "Você é agente da Divisão de Crimes Especiais do C.S.B. e, \nentre investigações e muita ação, enfrenta e subjuga agressores armados.",
    "Mas o que aguarda no fim da investigação não é um simples crime.",
  ],
} satisfies AboutMessages;

export default messages;
