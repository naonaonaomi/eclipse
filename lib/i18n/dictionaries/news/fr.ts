import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  carouselLabel: "Dernières actualités",
  carouselRole: "carrousel",
  trackLabel: "Liste des actualités. Utilisez les flèches gauche et droite pour naviguer",
  scrollbarLabel: "Position du défilement horizontal des actualités",
  filterLabel: "Filtrer par catégorie",
  allCategories: "TOUT",
  categories: {
    UPDATE: "MISE À JOUR",
    DLC:    "DLC",
    INFO:   "INFOS",
    EVENT:  "ÉVÉNEMENTS & OFFRES",
  },
  states: {
    ended: "TERMINÉ",
  },
  status: "Actualité {current} / {total}",
  viewerOpen: "Agrandir l’article",
  pageTitle: "Actualités",
  moreLink: "Tout voir",
  resultStatus: "{category} — articles : {count}",
  items: {
    "ver-1-2-echoes": {
      title: "Ver.1.2 « ECHOES » disponible",
      body: "Au programme : nouvelle zone, capacités GHOSTLINK et mode photo. Combats et maniabilité ont aussi été améliorés.\nDisponible sur toutes les plateformes. La nouvelle zone se débloque après la fin de l’histoire principale.",
    },
    "dlc-fragments-of-you-date": {
      title: "DLC narratif « Fragments of You » : sortie le {date:+44} {year:+44}",
      body: "La date de sortie du DLC narratif consacré aux souvenirs perdus est fixée.\nUne nouvelle histoire autour des Ghosts s’ouvre sur une affaire distincte du jeu de base.",
      movieTitle: "DLC narratif « Fragments of You » – Trailer de la date de sortie",
    },
    "ver-1-2-announce": {
      title: "Ver.1.2 « ECHOES » : sortie le {date:+18}",
      body: "Une mise à jour gratuite ajoutant une nouvelle zone, des capacités GHOSTLINK et un mode photo est prévue pour le {date:+18}.\nLes améliorations et ajustements seront détaillés à sa sortie.",
      movieTitle: "Ver.1.2 « ECHOES » – Trailer de la mise à jour",
    },
    "dlc-fragments-of-you-reveal": {
      title: "DLC narratif « Fragments of You » annoncé",
      body: "Une nouvelle enquête commence, sur la piste de souvenirs qui n’appartiennent à personne.\nLa date de sortie du DLC narratif sera communiquée ultérieurement.",
    },
    "event-steam-sale": {
      title: "Steam : -20 % sur le jeu de base (du {date:+0} au {date:+13})",
      body: "Pendant la promotion, le jeu de base bénéficiait de 20 % de réduction sur Steam.",
    },
    "ver-1-1-2": {
      title: "Ver.1.1.2 disponible",
      body: "Correction d’un problème empêchant parfois l’affichage des résultats d’analyse de CORTEX.\nLa stabilité de certaines zones a aussi été améliorée.",
    },
    "dlc-csb-field-colors": {
      title: "DLC cosmétique gratuit « C.S.B. FIELD COLORS » disponible",
      body: "De nouveaux coloris ont été ajoutés pour la veste d’agent.\nCe DLC modifie uniquement l’apparence et n’a aucun effet sur les statistiques.",
    },
    "info-cortex-analysis": {
      title: "Vidéo d’enquête « CORTEX ANALYSIS » en ligne",
      body: "Cette vidéo de gameplay va de la collecte des preuves à l’analyse des déplacements et de la chronologie par CORTEX.\nDécouvrez le déroulement de l’enquête, loin des combats.",
      movieTitle: "Présentation de l’enquête « CORTEX ANALYSIS »",
    },
    "dlc-neon-veil-pack": {
      title: "DLC cosmétique « NEON VEIL PACK » disponible",
      body: "Ajout de tenues d’agent et de skins d’armes inspirés de la ville la nuit.\nCe DLC modifie uniquement l’apparence et n’a aucun effet sur les performances en combat.",
    },
    "ver-1-1-1": {
      title: "Ver.1.1.1 disponible",
      body: "Correction d’un problème qui changeait involontairement la cible verrouillée en combat.\nL’affichage des résultats de CORTEX et le guidage vers la destination sur la carte ont aussi été ajustés.",
    },
    "info-weapons-hacking": {
      title: "Vidéo d’action « WEAPONS & HACKING » en ligne",
      body: "Cette vidéo présente le corps à corps à la lame, le tir au pistolet et le piratage des ennemis et des équipements.\nDécouvrez une action où l’on enchaîne les attaques pour renverser le cours du combat.",
      movieTitle: "Présentation de l’action « WEAPONS & HACKING »",
    },
    "ver-1-1": {
      title: "Ver.1.1 disponible",
      body: "Davantage d’options pour la taille des sous-titres et la configuration des commandes.\nLa chronologie de CORTEX a aussi été revue pour faciliter le suivi des informations pendant l’enquête.",
    },
    "ver-1-0-2": {
      title: "Ver.1.0.2 disponible",
      body: "Correction d’un problème bloquant la progression dans certaines missions du début.\nSi vous y étiez bloqué, veuillez réessayer après avoir installé la mise à jour.",
    },
    "ver-1-0-1": {
      title: "Mise à jour de lancement Ver.1.0.1 disponible",
      body: "Stabilité améliorée et correction de certains textes et effets de mise en scène.\nAvant de jouer, veuillez installer la dernière version du jeu.",
    },
    "info-launch-trailer": {
      title: "Trailer de lancement en ligne",
      body: "Le trailer de lancement est en ligne : un récit d’affaires liées aux Ghosts et une action ultrarapide mêlant lame, arme à feu et piratage.",
      movieTitle: "Trailer de lancement",
    },
    "info-launch": {
      title: "ECLIPSE: GHOST AWAKENING est disponible",
      body: "Le jeu d’action-aventure SF solo où vous affrontez les affaires de Ghosts en tant qu’agent du C.S.B. est sorti.\nAu-delà de l’enquête et des combats ultrarapides, traquez la vérité cachée dans la ville.",
    },
  },
} satisfies NewsMessages;

export default messages;
