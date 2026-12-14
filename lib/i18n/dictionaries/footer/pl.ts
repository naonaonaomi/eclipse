import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "Premiera", value: "Już w sprzedaży" },
    { label: "Gracze", value: "1" },
    { label: "Gatunek", value: "Przygodowa gra akcji sci-fi" },
    { label: "Klasyfikacja", value: "CERO: C (od 15 lat)" },
  ],
  platforms: "Platformy",
  languages: {
    label: "Języki",
    value: "japoński, angielski, francuski, włoski, niemiecki, hiszpański, polski, portugalski (Brazylia), chiński (tradycyjny i uproszczony), koreański, arabski",
  },
  toTop: "Wróć na górę",
  notices: [
    "Ta strona to promocyjna witryna fikcyjnej gry, stworzona samodzielnie na potrzeby portfolio. Żadna rzeczywista gra nie jest sprzedawana ani dystrybuowana.",
    "Z wyjątkiem ilustracji postaci w sekcji „CHARACTER” wszystkie obrazy na tej stronie zostały stworzone przy użyciu generatywnej AI.",
    "Wszelkie prawa do nazw rzeczywistych firm, nazw produktów i logo należą do ich właścicieli. Ta strona nie jest oficjalną witryną żadnej z tych firm i nie jest przez nie zatwierdzona ani sponsorowana. Informacje o platformach są fikcyjne.",
  ],
} satisfies FooterMessages;

export default messages;
