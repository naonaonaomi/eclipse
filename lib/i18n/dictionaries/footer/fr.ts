import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "Sortie", value: "Déjà disponible" },
    { label: "Joueurs", value: "1" },
    { label: "Genre", value: "Action-aventure SF" },
    { label: "Classification", value: "CERO : C (15 ans et plus)" },
  ],
  platforms: "Plateformes",
  languages: {
    label: "Langues",
    value: "Japonais, anglais, français, italien, allemand, espagnol, polonais, portugais (Brésil), chinois (traditionnel / simplifié), coréen, arabe",
  },
  toTop: "Haut de page",
  notices: [
    "Ce site est le site promotionnel d’un jeu fictif, créé de façon indépendante pour un portfolio. Aucun jeu réel n’est vendu ni distribué.",
    "À l’exception des illustrations de personnages de la section « CHARACTER », toutes les images de ce site ont été créées à l’aide d’une IA générative.",
    "Les droits relatifs aux noms de sociétés, noms de produits et logos réels appartiennent à leurs détenteurs respectifs. Ce site n’est le site officiel d’aucune de ces sociétés et n’est ni approuvé ni parrainé par elles. Les mentions relatives aux plateformes relèvent d’un univers fictif.",
  ],
} satisfies FooterMessages;

export default messages;
