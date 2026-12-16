import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  carouselLabel: "Últimas notícias",
  carouselRole: "carrossel",
  trackLabel: "Lista de notícias. Use as setas esquerda e direita para navegar",
  scrollbarLabel: "Posição da rolagem horizontal das notícias",
  filterLabel: "Filtrar por categoria",
  allCategories: "TUDO",
  categories: {
    UPDATE: "ATUALIZAÇÃO",
    DLC:    "DLC",
    INFO:   "AVISOS",
    EVENT:  "EVENTOS E OFERTAS",
  },
  states: {
    ended: "ENCERRADO",
  },
  status: "Notícia {current} / {total}",
  viewerOpen: "Ampliar notícia",
  pageTitle: "Notícias",
  moreLink: "Ver todas",
  resultStatus: "{category} — notícias: {count}",
  items: {
    "ver-1-2-echoes": {
      title: "Ver.1.2 “ECHOES” já disponível",
      body: "Adiciona uma nova área, habilidades de GHOSTLINK e o modo foto. O combate e os controles também foram aprimorados.\nDisponível em todas as plataformas. A nova área é liberada após a conclusão da história principal.",
    },
    "dlc-fragments-of-you-date": {
      title: "DLC de história “Fragments of You” chega em {date:+44} de {year:+44}",
      body: "Está definida a data de lançamento do DLC de história sobre memórias perdidas.\nA partir de um caso diferente do jogo principal, começa uma nova história em torno dos Ghosts.",
      movieTitle: "DLC de história “Fragments of You” – Trailer da data de lançamento",
    },
    "ver-1-2-announce": {
      title: "Ver.1.2 “ECHOES” chega em {date:+18}",
      body: "A atualização gratuita com uma nova área, habilidades de GHOSTLINK e o modo foto está prevista para {date:+18}.\nAs melhorias e os ajustes serão divulgados no lançamento.",
      movieTitle: "Ver.1.2 “ECHOES” – Trailer da atualização",
    },
    "dlc-fragments-of-you-reveal": {
      title: "DLC de história “Fragments of You” anunciado",
      body: "Começa uma nova investigação no rastro de memórias que não pertencem a ninguém.\nA data de lançamento do DLC de história será anunciada em breve.",
    },
    "event-steam-sale": {
      title: "Jogo base com 20% de desconto no Steam ({date:+0} a {date:+13})",
      body: "Durante o período, o jogo base no Steam foi vendido com 20% de desconto sobre o preço normal.",
    },
    "ver-1-1-2": {
      title: "Ver.1.1.2 já disponível",
      body: "Corrigimos uma falha que impedia a exibição dos resultados de análise do CORTEX em certas situações.\nTambém melhoramos a estabilidade em algumas áreas.",
    },
    "dlc-csb-field-colors": {
      title: "DLC visual gratuito “C.S.B. FIELD COLORS” já disponível",
      body: "Adicionamos novas variações de cor para a jaqueta de agente.\nEste DLC altera apenas a aparência e não afeta os atributos.",
    },
    "info-cortex-analysis": {
      title: "Vídeo de investigação “CORTEX ANALYSIS” no ar",
      body: "Este vídeo de gameplay vai da coleta de provas à análise de trajetos e linhas do tempo feita pelo CORTEX.\nVeja como flui a investigação do jogo, bem diferente do combate.",
      movieTitle: "Investigação em destaque “CORTEX ANALYSIS”",
    },
    "dlc-neon-veil-pack": {
      title: "DLC visual “NEON VEIL PACK” já disponível",
      body: "Adicionamos trajes de agente e visuais de armas inspirados na cidade à noite.\nEste DLC altera apenas a aparência e não afeta o desempenho em combate.",
    },
    "ver-1-1-1": {
      title: "Ver.1.1.1 já disponível",
      body: "Corrigimos uma falha que fazia o alvo travado mudar sem querer durante o combate.\nTambém ajustamos a exibição dos resultados do CORTEX e a indicação de destino no mapa.",
    },
    "info-weapons-hacking": {
      title: "Vídeo de ação “WEAPONS & HACKING” no ar",
      body: "Este vídeo apresenta o combate corpo a corpo com a lâmina, os tiros com a pistola e o hacking de inimigos e equipamentos.\nConfira a ação do jogo, em que encadear ataques vira o rumo da batalha.",
      movieTitle: "Ação em destaque “WEAPONS & HACKING”",
    },
    "ver-1-1": {
      title: "Ver.1.1 já disponível",
      body: "Ampliamos as opções de tamanho das legendas e de configuração dos controles.\nTambém revisamos a linha do tempo do CORTEX para facilitar o acompanhamento das informações durante a investigação.",
    },
    "ver-1-0-2": {
      title: "Ver.1.0.2 já disponível",
      body: "Corrigimos uma falha que impedia o progresso em algumas missões do início do jogo.\nSe você ficou sem conseguir avançar nesse ponto, tente novamente após aplicar a atualização.",
    },
    "ver-1-0-1": {
      title: "Atualização de lançamento Ver.1.0.1 já disponível",
      body: "Melhoramos a estabilidade e corrigimos alguns textos e efeitos de cena.\nAntes de começar a jogar, atualize o jogo para a versão mais recente.",
    },
    "info-launch-trailer": {
      title: "Trailer de lançamento no ar",
      body: "Já está no ar o trailer de lançamento, com a história dos casos que envolvem os Ghosts e a ação veloz que combina lâmina, arma de fogo e hacking.",
      movieTitle: "Trailer de lançamento",
    },
    "info-launch": {
      title: "ECLIPSE: GHOST AWAKENING já disponível",
      body: "Chegou o jogo single-player de ação e aventura sci-fi em que você enfrenta os casos dos Ghosts como agente do C.S.B.\nEntre investigações e combates velozes, vá atrás da verdade escondida na cidade.",
    },
  },
} satisfies NewsMessages;

export default messages;
