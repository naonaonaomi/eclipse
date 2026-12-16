import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  carouselLabel: "Najnowsze wiadomości",
  carouselRole: "karuzela",
  trackLabel: "Lista wiadomości. Przewijaj strzałkami w lewo i w prawo",
  scrollbarLabel: "Pozycja przewijania wiadomości w poziomie",
  filterLabel: "Filtruj według kategorii",
  allCategories: "WSZYSTKO",
  categories: {
    UPDATE: "AKTUALIZACJA",
    DLC:    "DLC",
    INFO:   "INFO",
    EVENT:  "EVENTY I PROMOCJE",
  },
  states: {
    ended: "ZAKOŃCZONE",
  },
  status: "Wiadomość {current} / {total}",
  viewerOpen: "Powiększ artykuł",
  pageTitle: "Wiadomości",
  moreLink: "Zobacz wszystkie",
  resultStatus: "{category} — artykuły: {count}",
  items: {
    "ver-1-2-echoes": {
      title: "Ver.1.2 „ECHOES” już dostępna",
      body: "Nowy obszar, zdolności GHOSTLINK i tryb foto. Ulepszyliśmy też walkę i sterowanie.\nDostępna na wszystkich platformach. Nowy obszar odblokujesz po ukończeniu głównej fabuły.",
    },
    "dlc-fragments-of-you-date": {
      title: "Fabularne DLC „Fragments of You” – premiera {date:+44} {year:+44}",
      body: "Znamy datę premiery fabularnego DLC o poszukiwaniu utraconych wspomnień.\nNowa opowieść o bytach Ghost zaczyna się od sprawy niezwiązanej z główną fabułą.",
      movieTitle: "Fabularne DLC „Fragments of You” – zwiastun z datą premiery",
    },
    "ver-1-2-announce": {
      title: "Ver.1.2 „ECHOES” – premiera {date:+18}",
      body: "Darmowa aktualizacja z nowym obszarem, zdolnościami GHOSTLINK i trybem foto ukaże się {date:+18}.\nListę ulepszeń i poprawek podamy w dniu premiery.",
      movieTitle: "Ver.1.2 „ECHOES” – zwiastun aktualizacji",
    },
    "dlc-fragments-of-you-reveal": {
      title: "Zapowiedź fabularnego DLC „Fragments of You”",
      body: "Rusza nowe śledztwo tropem wspomnień, które nie należą do nikogo.\nDatę premiery fabularnego DLC podamy w późniejszym terminie.",
    },
    "event-steam-sale": {
      title: "Wyprzedaż: gra na Steam 20% taniej ({date:+0} – {date:+13})",
      body: "W okresie promocji podstawowa wersja gry na Steam była dostępna o 20% taniej od ceny regularnej.",
    },
    "ver-1-1-2": {
      title: "Ver.1.1.2 już dostępna",
      body: "Naprawiliśmy błąd, przez który w niektórych sytuacjach nie wyświetlały się wyniki analizy CORTEX.\nPoprawiliśmy też stabilność działania w wybranych obszarach.",
    },
    "dlc-csb-field-colors": {
      title: "Darmowe DLC kosmetyczne „C.S.B. FIELD COLORS” już dostępne",
      body: "Dodaliśmy nowe warianty kolorystyczne kurtki śledczego.\nTo DLC zmienia wyłącznie wygląd i nie wpływa na statystyki.",
    },
    "info-cortex-analysis": {
      title: "Nowy film o śledztwie: „CORTEX ANALYSIS”",
      body: "Materiał z rozgrywki pokazuje drogę od zbierania dowodów po analizę tras i chronologii przez CORTEX.\nZobacz, jak przebiega śledztwo – inne niż walka oblicze gry.",
      movieTitle: "Prezentacja śledztwa „CORTEX ANALYSIS”",
    },
    "dlc-neon-veil-pack": {
      title: "DLC kosmetyczne „NEON VEIL PACK” już dostępne",
      body: "Dodaliśmy stroje śledczego i skórki broni inspirowane miastem nocą.\nTo DLC zmienia wyłącznie wygląd i nie wpływa na skuteczność w walce.",
    },
    "ver-1-1-1": {
      title: "Ver.1.1.1 już dostępna",
      body: "Naprawiliśmy błąd, przez który namierzany cel zmieniał się samoczynnie podczas walki.\nDopracowaliśmy też ekran wyników CORTEX i wskazywanie celu podróży na mapie.",
    },
    "info-weapons-hacking": {
      title: "Nowy film o akcji: „WEAPONS & HACKING”",
      body: "Film przedstawia walkę w zwarciu ostrzem, strzelanie z pistoletu oraz hakowanie wrogów i urządzeń.\nZobacz akcję, w której łączone ataki odwracają losy starcia.",
      movieTitle: "Prezentacja akcji „WEAPONS & HACKING”",
    },
    "ver-1-1": {
      title: "Ver.1.1 już dostępna",
      body: "Dodaliśmy więcej opcji rozmiaru napisów i ustawień sterowania.\nZmieniliśmy też widok chronologii CORTEX, by łatwiej było śledzić informacje w trakcie dochodzenia.",
    },
    "ver-1-0-2": {
      title: "Ver.1.0.2 już dostępna",
      body: "Naprawiliśmy błąd uniemożliwiający postęp w niektórych początkowych misjach.\nJeśli gra zatrzymała się w tym miejscu, zainstaluj aktualizację i spróbuj ponownie.",
    },
    "ver-1-0-1": {
      title: "Aktualizacja premierowa Ver.1.0.1 już dostępna",
      body: "Poprawiliśmy stabilność działania oraz część tekstów i scen.\nPrzed rozpoczęciem rozgrywki zaktualizuj grę do najnowszej wersji.",
    },
    "info-launch-trailer": {
      title: "Zwiastun premierowy już dostępny",
      body: "Zwiastun premierowy już jest: opowieść o sprawach powiązanych z bytami Ghost i błyskawiczna akcja łącząca ostrze, broń palną i hakowanie.",
      movieTitle: "Zwiastun premierowy",
    },
    "info-launch": {
      title: "Premiera „ECLIPSE: GHOST AWAKENING”",
      body: "Przygodowa gra akcji sci-fi dla jednego gracza, w której jako śledczy C.S.B. mierzysz się ze sprawami Ghost, jest już w sprzedaży.\nProwadź śledztwo, tocz błyskawiczne walki i odkryj prawdę ukrytą w mieście.",
    },
  },
} satisfies NewsMessages;

export default messages;
