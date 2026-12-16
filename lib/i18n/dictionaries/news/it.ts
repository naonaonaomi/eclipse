import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  carouselLabel: "Ultime notizie",
  carouselRole: "carosello",
  trackLabel: "Elenco delle notizie. Usa i tasti freccia sinistra e destra per spostarti",
  scrollbarLabel: "Posizione di scorrimento orizzontale delle notizie",
  filterLabel: "Filtra per categoria",
  allCategories: "TUTTE",
  categories: {
    UPDATE: "AGGIORNAMENTI",
    DLC:    "DLC",
    INFO:   "INFO",
    EVENT:  "EVENTI E PROMO",
  },
  states: {
    ended: "TERMINATO",
  },
  status: "Notizia {current} / {total}",
  viewerOpen: "Ingrandisci articolo",
  pageTitle: "Notizie",
  moreLink: "Vedi tutte",
  resultStatus: "{category} — articoli: {count}",
  items: {
    "ver-1-2-echoes": {
      title: "Ver.1.2 «ECHOES» ora disponibile",
      body: "Aggiunti una nuova area, abilità GHOSTLINK e la modalità foto. Migliorati anche il combattimento e i controlli.\nDisponibile su tutte le piattaforme. La nuova area si sblocca dopo aver completato la storia principale.",
    },
    "dlc-fragments-of-you-date": {
      title: "DLC narrativo «Fragments of You» – Data di uscita: {date:+44} {year:+44}",
      body: "Fissata la data di uscita del DLC narrativo dedicato ai ricordi perduti.\nDa un caso diverso da quello della storia principale prende il via una nuova vicenda legata ai Ghost.",
      movieTitle: "DLC narrativo «Fragments of You» – Trailer della data di uscita",
    },
    "ver-1-2-announce": {
      title: "Ver.1.2 «ECHOES» – Uscita prevista: {date:+18}",
      body: "In arrivo un aggiornamento gratuito con una nuova area, abilità GHOSTLINK e la modalità foto. Uscita prevista: {date:+18}.\nMiglioramenti e modifiche saranno comunicati al momento dell’uscita.",
      movieTitle: "Ver.1.2 «ECHOES» – Trailer dell’aggiornamento",
    },
    "dlc-fragments-of-you-reveal": {
      title: "Annunciato il DLC narrativo «Fragments of You»",
      body: "Ha inizio una nuova indagine sulle tracce di ricordi senza proprietario.\nLa data di uscita del DLC narrativo sarà comunicata in seguito.",
    },
    "event-steam-sale": {
      title: "Sconto del 20% sul gioco base per Steam ({date:+0} – {date:+13})",
      body: "Per tutta la durata dell’offerta, il gioco base su Steam era in vendita con il 20% di sconto sul prezzo normale.",
    },
    "ver-1-1-2": {
      title: "Ver.1.1.2 ora disponibile",
      body: "Risolto un problema per cui, in alcune situazioni, i risultati dell’analisi di CORTEX non venivano visualizzati.\nMigliorata inoltre la stabilità in alcune aree.",
    },
    "dlc-csb-field-colors": {
      title: "DLC estetico gratuito «C.S.B. FIELD COLORS» ora disponibile",
      body: "Aggiunte nuove varianti di colore per la giacca da agente.\nQuesto DLC modifica solo l’aspetto e non influisce sulle statistiche.",
    },
    "info-cortex-analysis": {
      title: "Pubblicato il video sull’indagine «CORTEX ANALYSIS»",
      body: "Un video di gameplay che va dalla raccolta delle prove all’analisi di spostamenti e cronologie con CORTEX.\nScopri come si svolge l’indagine, ben diversa dal combattimento.",
      movieTitle: "Presentazione dell’indagine «CORTEX ANALYSIS»",
    },
    "dlc-neon-veil-pack": {
      title: "DLC estetico «NEON VEIL PACK» ora disponibile",
      body: "Aggiunti abiti da agente e aspetti per le armi ispirati alla città di notte.\nQuesto DLC modifica solo l’aspetto e non influisce sulle prestazioni in combattimento.",
    },
    "ver-1-1-1": {
      title: "Ver.1.1.1 ora disponibile",
      body: "Risolto un problema per cui il bersaglio agganciato cambiava involontariamente durante il combattimento.\nRitoccate anche la visualizzazione dei risultati di CORTEX e le indicazioni di destinazione sulla mappa.",
    },
    "info-weapons-hacking": {
      title: "Pubblicato il video sull’azione «WEAPONS & HACKING»",
      body: "Il video presenta il corpo a corpo con la lama, il fuoco con la pistola e l’hacking di nemici e apparecchiature.\nScopri l’azione del gioco, in cui concatenare gli attacchi ribalta le sorti dello scontro.",
      movieTitle: "Presentazione dell’azione «WEAPONS & HACKING»",
    },
    "ver-1-1": {
      title: "Ver.1.1 ora disponibile",
      body: "Ampliate le opzioni per la dimensione dei sottotitoli e la configurazione dei comandi.\nRivista anche la cronologia di CORTEX, per seguire più facilmente le informazioni durante l’indagine.",
    },
    "ver-1-0-2": {
      title: "Ver.1.0.2 ora disponibile",
      body: "Risolto un problema che in alcune missioni iniziali impediva di proseguire.\nSe non riuscivi ad andare avanti in quel punto, riprova dopo aver installato l’aggiornamento.",
    },
    "ver-1-0-1": {
      title: "Aggiornamento del day one Ver.1.0.1 ora disponibile",
      body: "Migliorata la stabilità e corretti alcuni testi ed effetti scenici.\nPrima di iniziare a giocare, aggiorna il gioco all’ultima versione.",
    },
    "info-launch-trailer": {
      title: "Pubblicato il trailer di lancio",
      body: "È online il trailer di lancio: una storia sulle tracce dei casi legati ai Ghost e un’azione ad alta velocità che fonde lama, pistola e hacking.",
      movieTitle: "Trailer di lancio",
    },
    "info-launch": {
      title: "ECLIPSE: GHOST AWAKENING è ora disponibile",
      body: "È uscito l’action-adventure sci-fi single player in cui affronti i casi Ghost come agente del C.S.B.\nTra indagini e combattimenti ad alta velocità, insegui la verità nascosta nella città.",
    },
  },
} satisfies NewsMessages;

export default messages;
