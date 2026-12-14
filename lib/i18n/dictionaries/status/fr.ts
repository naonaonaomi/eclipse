import type { StatusMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  notFound: {
    label: "Page introuvable",
    heading: "Cette page semble s’être changée en Ghost",
    body: "L’URL a peut-être changé ou la page a été supprimée. \nVeuillez reprendre votre recherche depuis la page d’accueil.",
  },
  error: {
    label: "Une erreur est survenue",
    heading: "L’IA semble avoir ignoré ses ordres",
    body: "Un problème temporaire est survenu. \nVeuillez réessayer dans quelques instants.",
  },
  toTop: "ACCUEIL",
} satisfies StatusMessages;

export default messages;
