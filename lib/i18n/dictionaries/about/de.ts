import type { AboutMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  paragraphs: [
    "Eine nahe Zukunft, in der Menschen und Androiden zusammenleben.",
    "Aus den Erinnerungen der Menschen entstehen digitale Lebensformen, die „Ghosts“, \nund mit ihnen kommen Cyberkriminalität, Unruhen und Morde.",
    "Du ermittelst für die Abteilung für Sonderdelikte des C.S.B., \ngehst Spuren nach und überwältigst im Kampf bewaffnete Angreifer.",
    "Doch am Ende der Ermittlungen wartete weit mehr als ein gewöhnliches Verbrechen.",
  ],
} satisfies AboutMessages;

export default messages;
