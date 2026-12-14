import type { StatusMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  notFound: {
    label: "Pagina non trovata",
    heading: "Questa pagina sembra diventata un Ghost",
    body: "L’URL potrebbe essere cambiato o la pagina potrebbe essere stata rimossa. \nTorna alla home e riprova da lì.",
  },
  error: {
    label: "Si è verificato un errore",
    heading: "L’IA sembra aver ignorato gli ordini",
    body: "Si è verificato un problema temporaneo. \nAttendi qualche istante e riprova.",
  },
  toTop: "TORNA ALLA HOME",
} satisfies StatusMessages;

export default messages;
