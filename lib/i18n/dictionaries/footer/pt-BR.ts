import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "Lançamento", value: "Já disponível" },
    { label: "Jogadores", value: "1" },
    { label: "Gênero", value: "Ação e aventura sci-fi" },
    { label: "Classificação", value: "CERO: C (a partir de 15 anos)" },
  ],
  platforms: "Plataformas",
  languages: {
    label: "Idiomas",
    value: "Japonês, inglês, francês, italiano, alemão, espanhol, polonês, português (Brasil), chinês (tradicional e simplificado), coreano, árabe",
  },
  toTop: "Voltar ao TOPO",
  notices: [
    "Este é um site promocional de um jogo fictício, criado de forma independente para um portfólio. Nenhum jogo real é vendido ou distribuído.",
    "Com exceção das ilustrações de personagens da seção “CHARACTER”, todas as imagens deste site foram criadas com IA generativa.",
    "Os direitos sobre os nomes de empresas, nomes de produtos e logotipos reais pertencem aos respectivos titulares. Este não é um site oficial de nenhuma dessas empresas e não conta com a aprovação nem com o patrocínio delas. As informações sobre plataformas fazem parte da ambientação fictícia.",
  ],
} satisfies FooterMessages;

export default messages;
