import type { AboutMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  paragraphs: [
    "Un futuro cercano en el que humanos y androides conviven.",
    "De los recuerdos de la gente nacen formas de vida digitales, los «Ghosts», \ny con ellos estallan ciberdelitos, disturbios y asesinatos.",
    "Como agente de la División de Delitos Especiales del C.S.B., \ninvestigarás y combatirás para reducir a asaltantes armados.",
    "Pero lo que aguarda al final de la investigación no es un simple caso criminal.",
  ],
} satisfies AboutMessages;

export default messages;
