import type { StatusMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  notFound: {
    label: "Seite nicht gefunden",
    heading: "Diese Seite ist wohl zum Ghost geworden",
    body: "Die URL wurde möglicherweise geändert oder die Seite entfernt. \nBitte suche von der Startseite aus weiter.",
  },
  error: {
    label: "Ein Fehler ist aufgetreten",
    heading: "Die KI hat wohl ihre Befehle ignoriert",
    body: "Es liegt ein vorübergehendes Problem vor. \nBitte versuche es später noch einmal.",
  },
  toTop: "ZUR STARTSEITE",
} satisfies StatusMessages;

export default messages;
