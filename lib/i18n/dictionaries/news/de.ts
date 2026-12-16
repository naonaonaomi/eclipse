import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  carouselLabel: "Aktuelle News",
  carouselRole: "Karussell",
  trackLabel: "Newsliste. Mit den Pfeiltasten links und rechts blättern",
  scrollbarLabel: "Horizontale Scrollposition der News",
  filterLabel: "Nach Kategorie filtern",
  allCategories: "ALLE",
  categories: {
    UPDATE: "UPDATE",
    DLC:    "DLC",
    INFO:   "INFO",
    EVENT:  "EVENT & AKTION",
  },
  states: {
    ended: "BEENDET",
  },
  status: "News {current} / {total}",
  viewerOpen: "Artikel vergrößern",
  pageTitle: "News",
  moreLink: "Alle anzeigen",
  resultStatus: "{category} – Artikel: {count}",
  items: {
    "ver-1-2-echoes": {
      title: "Ver.1.2 „ECHOES“ jetzt verfügbar",
      body: "Neu dabei: ein weiteres Gebiet, GHOSTLINK-Fähigkeiten und ein Fotomodus. Auch Kampf und Steuerung wurden verbessert.\nAb sofort auf allen Plattformen. Das neue Gebiet öffnet sich nach Abschluss der Hauptstory.",
    },
    "dlc-fragments-of-you-date": {
      title: "Story-DLC „Fragments of You“ erscheint am {date:+44} {year:+44}",
      body: "Der Termin für den Story-DLC rund um verlorene Erinnerungen steht fest.\nMit einem Fall abseits der Hauptstory beginnt eine neue Geschichte um die Ghosts.",
      movieTitle: "Story-DLC „Fragments of You“ – Termin-Trailer",
    },
    "ver-1-2-announce": {
      title: "Ver.1.2 „ECHOES“ erscheint am {date:+18}",
      body: "Am {date:+18} erscheint ein kostenloses Update mit einem neuen Gebiet, GHOSTLINK-Fähigkeiten und einem Fotomodus.\nVerbesserungen und Anpassungen geben wir zur Veröffentlichung bekannt.",
      movieTitle: "Ver.1.2 „ECHOES“ – Update-Trailer",
    },
    "dlc-fragments-of-you-reveal": {
      title: "Story-DLC „Fragments of You“ angekündigt",
      body: "Eine neue Ermittlung beginnt – auf der Spur von Erinnerungen, die niemandem gehören.\nDen Termin für den Story-DLC geben wir später bekannt.",
    },
    "event-steam-sale": {
      title: "20 % Rabatt auf die Steam-Version ({date:+0} – {date:+13})",
      body: "Im Aktionszeitraum war das Hauptspiel auf Steam mit 20 % Rabatt auf den regulären Preis erhältlich.",
    },
    "ver-1-1-2": {
      title: "Ver.1.1.2 jetzt verfügbar",
      body: "Ein Fehler wurde behoben, durch den CORTEX-Analyseergebnisse in manchen Situationen nicht angezeigt wurden.\nAußerdem läuft das Spiel in einigen Gebieten nun stabiler.",
    },
    "dlc-csb-field-colors": {
      title: "Kostenloser Kosmetik-DLC „C.S.B. FIELD COLORS“ jetzt verfügbar",
      body: "Die Ermittlerjacke gibt es jetzt in neuen Farbvarianten.\nDieser DLC ändert nur das Aussehen und hat keinen Einfluss auf Werte.",
    },
    "info-cortex-analysis": {
      title: "Ermittlungsvideo „CORTEX ANALYSIS“ veröffentlicht",
      body: "Das Gameplay-Video zeigt alles vom Sammeln der Beweise bis zur CORTEX-Analyse von Bewegungsprofilen und Zeitabläufen.\nSo läuft die Ermittlung abseits der Kämpfe ab.",
      movieTitle: "Ermittlung im Überblick: „CORTEX ANALYSIS“",
    },
    "dlc-neon-veil-pack": {
      title: "Kosmetik-DLC „NEON VEIL PACK“ jetzt verfügbar",
      body: "Neu: Ermittler-Outfits und Waffen-Skins im Stil der nächtlichen Stadt.\nDieser DLC ändert nur das Aussehen und hat keinen Einfluss auf die Kampfleistung.",
    },
    "ver-1-1-1": {
      title: "Ver.1.1.1 jetzt verfügbar",
      body: "Ein Fehler wurde behoben, durch den das anvisierte Ziel im Kampf ungewollt wechselte.\nAuch die Ergebnisanzeige von CORTEX und die Zielführung auf der Karte wurden angepasst.",
    },
    "info-weapons-hacking": {
      title: "Action-Video „WEAPONS & HACKING“ veröffentlicht",
      body: "Das Video zeigt den Nahkampf mit der Klinge, Schüsse mit der Pistole und das Hacken von Gegnern und Anlagen.\nErlebe die Action, in der verkettete Angriffe das Blatt wenden.",
      movieTitle: "Action im Überblick: „WEAPONS & HACKING“",
    },
    "ver-1-1": {
      title: "Ver.1.1 jetzt verfügbar",
      body: "Für Untertitelgröße und Steuerung gibt es jetzt mehr Optionen.\nAuch die Zeitleiste von CORTEX wurde überarbeitet, damit du Informationen während der Ermittlung leichter verfolgen kannst.",
    },
    "ver-1-0-2": {
      title: "Ver.1.0.2 jetzt verfügbar",
      body: "Ein Fehler wurde behoben, durch den es in einigen frühen Missionen nicht mehr weiterging.\nFalls du dort festhingst, versuche es bitte nach dem Update noch einmal.",
    },
    "ver-1-0-1": {
      title: "Day-One-Update Ver.1.0.1 jetzt verfügbar",
      body: "Die Stabilität wurde verbessert, einige Texte und Inszenierungen wurden korrigiert.\nBitte aktualisiere das Spiel vor dem Start auf die neueste Version.",
    },
    "info-launch-trailer": {
      title: "Launch-Trailer veröffentlicht",
      body: "Der Launch-Trailer ist da: mit einer Geschichte um Fälle, in die Ghosts verwickelt sind, und rasanter Action aus Klinge, Schusswaffe und Hacking.",
      movieTitle: "Launch-Trailer",
    },
    "info-launch": {
      title: "ECLIPSE: GHOST AWAKENING jetzt erhältlich",
      body: "Das Einzelspieler-Sci-Fi-Action-Adventure, in dem du für das C.S.B. in Ghost-Fällen ermittelst, ist da.\nSpüre zwischen Ermittlung und rasanten Kämpfen der Wahrheit nach, die in der Stadt verborgen liegt.",
    },
  },
} satisfies NewsMessages;

export default messages;
