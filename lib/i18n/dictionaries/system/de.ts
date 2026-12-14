import type { SystemMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  tagline: ["Kämpfen. Ermitteln. ", "Den Fall lösen."],
  intro: "Ermittle für die Abteilung für Sonderdelikte des C.S.B. in Fällen rund um Ghosts. \nEin Einzelspieler-Sci-Fi-Action-Adventure, in dem rasante Action und Ermittlungsarbeit aufeinandertreffen.",
  combat: {
    label: "Kampf",
    features: {
      weapons: {
        label: "Waffen",
        text: "Im Nahkampf schlägst du mit der Klinge zu, auf Distanz antwortest du mit der Pistole. Wechsle je nach Reichweite und Bewegung des Gegners und verkette deine Angriffe zu einem fließenden Ablauf.",
        imageAlt: "Auf einem Güterbahnhof schwingt die Hauptfigur eine Klinge und feuert zugleich mit der Pistole auf einen Kampfroboter.",
      },
      hacking: {
        label: "Hacking",
        text: "Greife auf Anlagen in der Umgebung und auf die Cyberkörper deiner Gegner zu, um Angriffschancen zu schaffen. Wähle dein Ziel mit Bedacht und nutze die kurze Blöße für eine Kombo.",
        imageAlt: "Das Terminal der Hauptfigur zeigt eine Überwachungskamera und ein Türschloss.",
      },
      ghostlink: {
        label: "Ghost-Verbindung",
        text: "Verbinde dich über ein Spezialgerät kurzzeitig mit einem Ghost und entfessle dessen Fähigkeiten. Kombiniere Kräfte jenseits körperlicher Grenzen mit deinen Waffen zu Kombos, die nur dir gehören.",
        imageAlt: "Violettes Licht läuft über den Arm der mit einem Ghost verbundenen Hauptfigur.",
      },
    },
  },
  investigation: {
    label: "Ermittlung",
    worldLabel: "Welt",
    lead: "Vom Vergnügungsviertel über illegale Entsorgungszonen bis in die Netzwerke im Untergrund. \nFolge den Hinweisen und erkunde eine von KI verwaltete Stadt. \nEntdecke verborgene Wege, Anlagen und illegale Netzwerke und komm der Wahrheit über die Erinnerungen näher, die in der Stadt zurückgeblieben sind.",
    scenesLabel: "Bild der Stadterkundung auswählen",
    scenes: {
      sky: {
        name: "Himmelsstadt",
        imageAlt: "Schmale Brücken verbinden eine Stadt, die über den Wolken schwebt.",
      },
      reservoir: {
        name: "Überflutete Anlage",
        imageAlt: "Ein Steg mit Geländer führt durch eine alte, im Wasser versunkene Anlage.",
      },
      outpost: {
        name: "Außenposten im Ödland",
        imageAlt: "Am Fuß eines Berges im Abendrot reihen sich Solarmodule und flache Gebäude.",
      },
      glacier: {
        name: "Gletscher-Hängebrücke",
        imageAlt: "Eine Hängebrücke überspannt eine Eisschlucht im Schneegebirge und führt zu einer Anlage auf der anderen Seite.",
      },
      facility: {
        name: "Im Inneren der Anlage",
        imageAlt: "Im Inneren einer Anlage winden sich Stege und Treppen um eine riesige Säule.",
      },
    },
  },
  cortex: {
    label: "Analyse-KI",
    imageAlt: "Die Hauptfigur schließt ein Terminal an den Arm eines Cyberkörpers an und untersucht die hinterlassenen Aufzeichnungen.",
    paragraphs: [
      "Die integrierte Analyse-KI „CORTEX“ hilft dir, gesammelte Beweise auszuwerten. \nSie macht die Wege von Personen und den zeitlichen Ablauf eines Falls sichtbar.",
      "Gehst du einem Widerspruch in den Aufzeichnungen nach oder brichst du zu einem neuen Ort auf? \nDeute die Analyse und lege dein nächstes Ermittlungsziel fest.",
    ],
  },
} satisfies SystemMessages;

export default messages;
