import type { StatusMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  notFound: {
    label: "Página não encontrada",
    heading: "Parece que esta página virou um Ghost",
    body: "O URL pode ter mudado ou a página pode ter sido removida. \nVolte à página inicial e procure a partir de lá.",
  },
  error: {
    label: "Ocorreu um erro",
    heading: "Parece que a IA ignorou as ordens",
    body: "Ocorreu um problema temporário. \nAguarde um pouco e tente novamente.",
  },
  toTop: "VOLTAR AO INÍCIO",
} satisfies StatusMessages;

export default messages;
