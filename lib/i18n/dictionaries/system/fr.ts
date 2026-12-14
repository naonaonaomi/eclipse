import type { SystemMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  tagline: ["Combattez. Enquêtez. ", "Percez la vérité."],
  intro: "Agent de la Division des crimes spéciaux du C.S.B., enquêtez sur les affaires liées aux Ghosts. \nUn jeu d’action-aventure SF solo où action ultrarapide et enquête se croisent.",
  combat: {
    label: "Combat",
    features: {
      weapons: {
        label: "Armes",
        text: "Tranchez à la lame au corps à corps et ripostez au pistolet contre les ennemis éloignés. Alternez selon la distance et les mouvements de l’adversaire, et enchaînez vos attaques avec fluidité.",
        imageAlt: "Dans une gare de fret, l’agent fend l’air de sa lame tout en tirant au pistolet sur un soldat mécanique.",
      },
      hacking: {
        label: "Piratage",
        text: "Accédez aux équipements alentour et aux corps cybernétiques ennemis pour ouvrir des brèches. Ciblez juste et transformez cette fraction de seconde en combo.",
        imageAlt: "Le terminal de l’agent affiche une caméra de surveillance et le verrou d’une porte.",
      },
      ghostlink: {
        label: "Lien Ghost",
        text: "Connectez-vous brièvement à un Ghost grâce à un dispositif spécial pour puiser dans ses capacités. Associez à vos armes une puissance qui dépasse les limites du corps et créez des enchaînements bien à vous.",
        imageAlt: "Une lueur violette parcourt le bras de l’agent en lien avec un Ghost.",
      },
    },
  },
  investigation: {
    label: "Enquête",
    worldLabel: "Monde",
    lead: "Des quartiers animés aux zones de décharge illégale, jusqu’aux réseaux souterrains. \nSuivez les indices de chaque affaire et explorez une ville administrée par l’IA. \nDécouvrez passages cachés, installations et réseaux illégaux, et approchez la vérité grâce aux souvenirs laissés dans la ville.",
    scenesLabel: "Choisir une image d’exploration urbaine",
    scenes: {
      sky: {
        name: "Cité céleste",
        imageAlt: "Des passerelles étroites relient une ville flottant au-dessus des nuages.",
      },
      reservoir: {
        name: "Site englouti",
        imageAlt: "Une passerelle bordée de garde-corps traverse un ancien site englouti sous les eaux.",
      },
      outpost: {
        name: "Avant-poste aride",
        imageAlt: "Des panneaux solaires et des bâtiments bas s’alignent au pied d’une montagne baignée par le soleil couchant.",
      },
      glacier: {
        name: "Pont du glacier",
        imageAlt: "Un pont suspendu enjambe une gorge de glace dans des montagnes enneigées et mène à un site sur l’autre rive.",
      },
      facility: {
        name: "Intérieur du site",
        imageAlt: "À l’intérieur d’un site, passerelles et escaliers s’enroulent autour d’un pilier géant.",
      },
    },
  },
  cortex: {
    label: "IA d’analyse",
    imageAlt: "L’agent relie un terminal au bras d’un corps cybernétique et examine les données qui y subsistent.",
    paragraphs: [
      "L’IA d’analyse intégrée « CORTEX » vous aide à analyser les preuves recueillies. \nElle visualise les déplacements des individus et la chronologie des affaires.",
      "Suivre une contradiction dans les archives ou gagner un nouveau lieu ? \nDéchiffrez les résultats d’analyse et choisissez votre prochaine cible d’enquête.",
    ],
  },
} satisfies SystemMessages;

export default messages;
