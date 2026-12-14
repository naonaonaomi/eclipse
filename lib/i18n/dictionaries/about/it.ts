import type { AboutMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  paragraphs: [
    "Un futuro prossimo in cui esseri umani e androidi convivono.",
    "Dai ricordi delle persone nascono forme di vita digitali chiamate «Ghost», \ne con loro dilagano crimini informatici, rivolte e omicidi.",
    "Come agente della Divisione Crimini Speciali del C.S.B., \nindaghi e combatti per neutralizzare assalitori armati.",
    "Ma ciò che ti attende in fondo all’indagine non è un semplice caso criminale.",
  ],
} satisfies AboutMessages;

export default messages;
