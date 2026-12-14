import type { AboutMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  paragraphs: [
    "A near future where humans and androids coexist.",
    "Digital life-forms known as “Ghosts” are born from people’s memories, \nand Ghost-related cybercrime, riots, and murders break out.",
    "As an investigator with the C.S.B. Special Crimes Investigation Division, \nfollow the evidence and take on armed attackers.",
    "But what awaits you goes far beyond an ordinary criminal case.",
  ],
} satisfies AboutMessages;

export default messages;
