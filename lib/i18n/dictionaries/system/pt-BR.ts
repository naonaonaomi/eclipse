import type { SystemMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  tagline: ["Lute. Investigue. ", "Desvende o caso."],
  intro: "Como agente da Divisão de Crimes Especiais do C.S.B., siga o rastro dos casos que envolvem os Ghosts. \nUm jogo single-player de ação e aventura sci-fi em que ação veloz e investigação se cruzam.",
  combat: {
    label: "Combate",
    features: {
      weapons: {
        label: "Armas",
        text: "De perto, avance com a lâmina; à distância, responda com a pistola. Alterne entre as duas conforme o alcance e os movimentos do inimigo e encadeie seus ataques com fluidez.",
        imageAlt: "Em um pátio de cargas, agente golpeia com a lâmina enquanto dispara a pistola contra um soldado mecânico.",
      },
      hacking: {
        label: "Hacking",
        text: "Acesse os equipamentos ao redor e os corpos cibernéticos dos inimigos para criar chances de ataque. Escolha bem o alvo e transforme a brecha de um instante em um combo.",
        imageAlt: "Terminal de agente do C.S.B. exibe uma câmera de vigilância e a trava de uma porta.",
      },
      ghostlink: {
        label: "Elo Ghost",
        text: "Conecte-se temporariamente a um Ghost por meio de um dispositivo especial e desperte as habilidades dele. Una às suas armas um poder que supera os limites do corpo e crie combos só seus.",
        imageAlt: "Luz roxa percorre o braço de agente em conexão com um Ghost.",
      },
    },
  },
  investigation: {
    label: "Investigação",
    worldLabel: "Mundo",
    lead: "Das zonas de entretenimento às áreas de descarte ilegal e às redes subterrâneas. \nSiga as pistas de cada caso e explore uma cidade controlada por IA. \nDescubra rotas e instalações ocultas e redes ilegais, e aproxime-se da verdade pelas memórias deixadas na cidade.",
    scenesLabel: "Escolha uma imagem da exploração urbana",
    scenes: {
      sky: {
        name: "Cidade Aérea",
        imageAlt: "Passarelas estreitas ligam uma cidade que flutua acima das nuvens.",
      },
      reservoir: {
        name: "Instalação Submersa",
        imageAlt: "Uma passarela com corrimão atravessa o interior de uma antiga instalação alagada.",
      },
      outpost: {
        name: "Posto no Ermo",
        imageAlt: "Painéis solares e construções baixas se alinham ao pé de uma montanha tingida pelo pôr do sol.",
      },
      glacier: {
        name: "Ponte da Geleira",
        imageAlt: "Uma ponte pênsil cruza um vale de gelo nas montanhas nevadas e leva a uma instalação na outra margem.",
      },
      facility: {
        name: "Interior da Instalação",
        imageAlt: "Passarelas e escadas contornam um pilar gigantesco no interior de uma instalação.",
      },
    },
  },
  cortex: {
    label: "Córtex",
    imageAlt: "Agente conecta um terminal ao braço de um corpo cibernético e examina os registros deixados.",
    paragraphs: [
      "A IA de análise integrada “CORTEX” ajuda a analisar as provas que você coleta. \nEla torna visíveis os passos das pessoas e a linha do tempo de cada caso.",
      "Seguir uma contradição nos registros ou partir para um novo local? \nInterprete os resultados da análise e defina o próximo alvo da investigação.",
    ],
  },
} satisfies SystemMessages;

export default messages;
