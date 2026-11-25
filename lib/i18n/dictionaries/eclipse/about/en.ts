import type { AboutMessages } from "./ja";

// スマホでは改行が消えて前後の行がつながるので、改行の前に空白を入れておく
const messages = {
  genre: "SCI-FI ACTION-ADVENTURE",
  paragraphs: [
    "A near future where humans and androids coexist.",
    "Digital life-forms known as “Ghosts” are born from people’s memories, \nand Ghost-related cybercrime, riots, and murders break out.",
    "You are an investigator with the C.S.B. Special Crimes Investigation Division, \ninvestigating cases and fighting to subdue armed attackers.",
    "What awaited at the end of the investigation was no ordinary crime.",
  ],
} satisfies AboutMessages;

export default messages;
