import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "Uscita", value: "Già disponibile" },
    { label: "Giocatori", value: "1" },
    { label: "Genere", value: "Action-adventure sci-fi" },
    { label: "Classificazione", value: "CERO: C (dai 15 anni in su)" },
  ],
  platforms: "Piattaforme",
  languages: {
    label: "Lingue",
    value: "Giapponese, inglese, francese, italiano, tedesco, spagnolo, polacco, portoghese (Brasile), cinese (tradizionale e semplificato), coreano, arabo",
  },
  toTop: "Torna in cima",
  notices: [
    "Questo è il sito promozionale di un videogioco immaginario, realizzato in autonomia per un portfolio. Nessun gioco viene realmente venduto o distribuito.",
    "A eccezione delle illustrazioni dei personaggi nella sezione «CHARACTER», tutte le immagini pubblicate sono state realizzate con l’IA generativa.",
    "I diritti su nomi di società, nomi di prodotti e loghi realmente esistenti appartengono ai rispettivi titolari. Questo sito non è il sito ufficiale di alcuna di tali società e non è approvato né sponsorizzato da esse. Le indicazioni relative alle piattaforme fanno parte dell’ambientazione immaginaria.",
  ],
} satisfies FooterMessages;

export default messages;
