import type { AboutMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  paragraphs: [
    "Un futur proche où humains et androïdes coexistent.",
    "Des formes de vie numériques, les « Ghosts », naissent de la mémoire des hommes, \net avec elles cybercrimes, émeutes et meurtres.",
    "Vous incarnez un agent de la Division des crimes spéciaux du C.S.B. : \nenquêtez, combattez et neutralisez des assaillants armés.",
    "Mais au bout de l’enquête vous attend bien plus qu’une simple affaire criminelle.",
  ],
} satisfies AboutMessages;

export default messages;
