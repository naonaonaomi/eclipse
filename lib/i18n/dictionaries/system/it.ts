import type { SystemMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  tagline: ["Combatti. Indaga. ", "Svela la verità."],
  intro: "Come agente della Divisione Crimini Speciali del C.S.B., indaga sui casi legati ai Ghost. \nUn action-adventure sci-fi single player in cui azione ad alta velocità e indagine si intrecciano.",
  combat: {
    label: "Combattimento",
    features: {
      weapons: {
        label: "Armi",
        text: "Affonda con la lama nel corpo a corpo e rispondi con la pistola ai nemici lontani. Alterna le armi in base alla distanza e ai movimenti del nemico e concatena gli attacchi in un unico flusso.",
        imageAlt: "In uno scalo merci, l’agente sferra un fendente con la lama mentre spara con la pistola a un soldato meccanico.",
      },
      hacking: {
        label: "Hacking",
        text: "Accedi alle apparecchiature circostanti e ai corpi cibernetici dei nemici per crearti l’occasione di attaccare. Scegli bene il bersaglio e trasforma quell’attimo di vulnerabilità in una combo.",
        imageAlt: "Il terminale dell’agente mostra una telecamera di sorveglianza e la serratura di una porta.",
      },
      ghostlink: {
        label: "Legame Ghost",
        text: "Collegati temporaneamente a un Ghost tramite un dispositivo speciale e sprigionane le capacità. Unisci alle armi una forza che supera i limiti del corpo e crea combinazioni soltanto tue.",
        imageAlt: "Una luce viola percorre il braccio dell’agente in collegamento con un Ghost.",
      },
    },
  },
  investigation: {
    label: "Indagine",
    worldLabel: "Mondo",
    lead: "Dai quartieri del divertimento alle zone di smaltimento illegale, fino alle reti sotterranee. \nSegui gli indizi di ogni caso ed esplora una città governata dall’IA. \nScopri percorsi nascosti, strutture e reti illegali, e avvicinati alla verità attraverso i ricordi rimasti in città.",
    scenesLabel: "Scegli un’immagine dell’esplorazione urbana",
    scenes: {
      sky: {
        name: "Città sospesa",
        imageAlt: "Sottili passerelle collegano una città sospesa sopra le nuvole.",
      },
      reservoir: {
        name: "Struttura sommersa",
        imageAlt: "Una passerella con corrimano attraversa l’interno di una vecchia struttura sommersa dall’acqua.",
      },
      outpost: {
        name: "Avamposto desolato",
        imageAlt: "Pannelli solari e bassi edifici si allineano ai piedi di una montagna tinta dal tramonto.",
      },
      glacier: {
        name: "Ponte sul ghiacciaio",
        imageAlt: "Tra le montagne innevate, un ponte sospeso attraversa una gola di ghiaccio e conduce alla struttura sull’altra sponda.",
      },
      facility: {
        name: "Interno della struttura",
        imageAlt: "All’interno di una struttura, passerelle e scale si snodano attorno a un pilastro gigantesco.",
      },
    },
  },
  cortex: {
    label: "IA di analisi",
    imageAlt: "L’agente collega un terminale al braccio di un corpo cibernetico ed esamina le registrazioni rimaste.",
    paragraphs: [
      "L’IA di analisi integrata «CORTEX» ti aiuta a esaminare le prove raccolte. \nVisualizza gli spostamenti delle persone e la cronologia dei casi.",
      "Inseguire le contraddizioni nelle registrazioni o dirigerti verso un nuovo luogo? \nInterpreta i risultati dell’analisi e stabilisci il prossimo obiettivo dell’indagine.",
    ],
  },
} satisfies SystemMessages;

export default messages;
