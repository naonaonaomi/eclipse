import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "Release", value: "Jetzt erhältlich" },
    { label: "Spieler", value: "1" },
    { label: "Genre", value: "Sci-Fi-Action-Adventure" },
    { label: "Freigabe", value: "CERO: C (ab 15 Jahren)" },
  ],
  platforms: "Plattformen",
  languages: {
    label: "Sprachen",
    value: "Japanisch, Englisch, Französisch, Italienisch, Deutsch, Spanisch, Polnisch, Portugiesisch (Brasilien), Chinesisch (traditionell / vereinfacht), Koreanisch, Arabisch",
  },
  toTop: "Nach oben",
  notices: [
    "Diese Website ist die Promotion-Seite eines fiktiven Spiels und wurde in Eigenregie für ein Portfolio erstellt. Ein tatsächliches Spiel wird weder verkauft noch vertrieben.",
    "Mit Ausnahme der Charakterillustrationen im Abschnitt „CHARACTER“ wurden alle Bilder auf dieser Website mit generativer KI erstellt.",
    "Die Rechte an real existierenden Firmennamen, Produktnamen und Logos liegen bei den jeweiligen Rechteinhabern. Diese Website ist keine offizielle Website dieser Unternehmen und wird von ihnen weder unterstützt noch gesponsert. Die Angaben zu den Plattformen sind Teil der fiktiven Spielwelt.",
  ],
} satisfies FooterMessages;

export default messages;
