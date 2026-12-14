import type { SystemMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  tagline: ["Walcz. Prowadź śledztwo. ", "Odkryj prawdę."],
  intro: "Jako śledczy Wydziału ds. Przestępstw Specjalnych C.S.B. tropisz sprawy powiązane z bytami Ghost. \nPrzygodowa gra akcji sci-fi dla jednego gracza, w której błyskawiczna akcja splata się ze śledztwem.",
  combat: {
    label: "Walka",
    features: {
      weapons: {
        label: "Broń",
        text: "W zwarciu tnij ostrzem, a do odległych wrogów strzelaj z pistoletu. Dobieraj broń do dystansu i ruchów przeciwnika i płynnie łącz kolejne ataki.",
        imageAlt: "Na placu przeładunkowym śledczy bierze zamach ostrzem i jednocześnie strzela z pistoletu do robota bojowego.",
      },
      hacking: {
        label: "Hakowanie",
        text: "Włamuj się do pobliskich urządzeń i cyberciał wrogów, by stworzyć okazję do ataku. Wybierz cel i zamień chwilową lukę w obronie w serię ciosów.",
        imageAlt: "Terminal śledczego pokazuje kamerę monitoringu i zamek drzwi.",
      },
      ghostlink: {
        label: "Łącze z Ghost",
        text: "Za pomocą specjalnego urządzenia połącz się na chwilę z Ghost i sięgnij po jego zdolności. Połącz moc przekraczającą granice ciała z bronią i twórz kombinacje, jakich nie ma nikt inny.",
        imageAlt: "Po ramieniu śledczego, który łączy się z Ghost, przebiega fioletowe światło.",
      },
    },
  },
  investigation: {
    label: "Śledztwo",
    worldLabel: "Świat",
    lead: "Od dzielnic rozrywki, przez strefy nielegalnych wysypisk, po podziemne sieci. \nPodążaj za tropami i eksploruj miasto zarządzane przez AI. \nOdkrywaj ukryte przejścia, obiekty i nielegalne sieci, a dzięki wspomnieniom pozostawionym w mieście zbliż się do prawdy.",
    scenesLabel: "Wybierz obraz eksploracji miasta",
    scenes: {
      sky: {
        name: "Podniebne miasto",
        imageAlt: "Wąskie kładki łączą miasto unoszące się ponad chmurami.",
      },
      reservoir: {
        name: "Zalany obiekt",
        imageAlt: "Pomost z poręczami biegnie nad wodą wewnątrz starego, zalanego obiektu.",
      },
      outpost: {
        name: "Placówka na pustkowiu",
        imageAlt: "U stóp góry skąpanej w zachodzącym słońcu stoją panele słoneczne i niskie budynki.",
      },
      glacier: {
        name: "Most na lodowcu",
        imageAlt: "Nad lodowym wąwozem w ośnieżonych górach wisi most prowadzący do obiektu na drugim brzegu.",
      },
      facility: {
        name: "Wnętrze obiektu",
        imageAlt: "Wewnątrz obiektu pomosty i schody oplatają gigantyczny filar.",
      },
    },
  },
  cortex: {
    label: "AI analityczna",
    imageAlt: "Śledczy podłącza terminal do ramienia cyberciała i bada pozostawione zapisy.",
    paragraphs: [
      "Zintegrowana AI analityczna „CORTEX” pomaga analizować zebrane dowody. \nWizualizuje trasy przemieszczania się osób i chronologię zdarzeń.",
      "Zbadać sprzeczność w zapisach czy ruszyć w nowe miejsce? \nOdczytaj wyniki analizy i wybierz kolejny cel śledztwa.",
    ],
  },
} satisfies SystemMessages;

export default messages;
