import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  carouselLabel: "Últimas noticias",
  carouselRole: "carrusel",
  trackLabel: "Lista de noticias. Usa las flechas izquierda y derecha para moverte",
  scrollbarLabel: "Posición de desplazamiento horizontal de las noticias",
  filterLabel: "Filtrar por categoría",
  allCategories: "TODO",
  categories: {
    UPDATE: "ACTUALIZACIÓN",
    DLC:    "DLC",
    INFO:   "AVISOS",
    EVENT:  "EVENTO Y CAMPAÑA",
  },
  states: {
    ended: "FINALIZADO",
  },
  status: "Noticia {current} / {total}",
  viewerOpen: "Ampliar noticia",
  pageTitle: "Noticias",
  moreLink: "Ver todas",
  resultStatus: "{category} — noticias: {count}",
  items: {
    "ver-1-2-echoes": {
      title: "Ver.1.2 “ECHOES” ya disponible",
      body: "Agrega una nueva área, habilidades de GHOSTLINK y un modo foto. También mejoramos el combate y los controles.\nYa disponible en todas las plataformas. La nueva área se desbloquea al terminar la historia principal.",
    },
    "dlc-fragments-of-you-date": {
      title: "El DLC de historia “Fragments of You” llega el {date:+44} de {year:+44}",
      body: "Ya hay fecha de lanzamiento para el DLC de historia sobre los recuerdos perdidos.\nUn caso distinto al del juego base da inicio a una nueva historia en torno a los Ghosts.",
      movieTitle: "Tráiler de fecha de lanzamiento del DLC “Fragments of You”",
    },
    "ver-1-2-announce": {
      title: "Ver.1.2 “ECHOES” llega el {date:+18}",
      body: "El {date:+18} llegará una actualización gratuita con una nueva área, habilidades de GHOSTLINK y un modo foto.\nEl día del lanzamiento informaremos también sobre las mejoras y los ajustes.",
      movieTitle: "Tráiler de la actualización Ver.1.2 “ECHOES”",
    },
    "dlc-fragments-of-you-reveal": {
      title: "Se anuncia el DLC de historia “Fragments of You”",
      body: "Comienza una nueva investigación tras el rastro de recuerdos que no pertenecen a nadie.\nLa fecha de lanzamiento del DLC de historia se anunciará más adelante.",
    },
    "event-steam-sale": {
      title: "20% de descuento en el juego base de Steam (del {date:+0} al {date:+13})",
      body: "Durante la promoción, el juego base de Steam estuvo a la venta con un 20% de descuento sobre su precio regular.",
    },
    "ver-1-1-2": {
      title: "Ver.1.1.2 ya disponible",
      body: "Corregimos un error que, en ciertas situaciones, impedía que se mostraran los resultados del análisis de CORTEX.\nTambién mejoramos la estabilidad en algunas áreas.",
    },
    "dlc-csb-field-colors": {
      title: "DLC cosmético gratuito “C.S.B. FIELD COLORS” ya disponible",
      body: "Agregamos nuevas variantes de color para la chaqueta de agente.\nEste DLC solo cambia la apariencia y no afecta las estadísticas.",
    },
    "info-cortex-analysis": {
      title: "Nuevo video de investigación: “CORTEX ANALYSIS”",
      body: "Este video de juego muestra desde la recolección de pruebas hasta el análisis de movimientos y cronologías con CORTEX.\nConoce cómo se desarrolla la investigación, muy distinta del combate.",
      movieTitle: "Presentación de investigación “CORTEX ANALYSIS”",
    },
    "dlc-neon-veil-pack": {
      title: "DLC cosmético “NEON VEIL PACK” ya disponible",
      body: "Agregamos atuendos de agente y aspectos de armas inspirados en la ciudad de noche.\nEste DLC solo cambia la apariencia y no afecta el rendimiento en combate.",
    },
    "ver-1-1-1": {
      title: "Ver.1.1.1 ya disponible",
      body: "Corregimos un error que cambiaba el objetivo fijado de forma involuntaria durante el combate.\nTambién ajustamos la pantalla de resultados de CORTEX y la guía de destino en el mapa.",
    },
    "info-weapons-hacking": {
      title: "Nuevo video de acción: “WEAPONS & HACKING”",
      body: "Este video presenta el combate cercano con la hoja, los disparos con la pistola y el hackeo de enemigos y equipos.\nDescubre la acción del juego: encadena ataques para cambiar el rumbo del combate.",
      movieTitle: "Presentación de acción “WEAPONS & HACKING”",
    },
    "ver-1-1": {
      title: "Ver.1.1 ya disponible",
      body: "Ampliamos las opciones de tamaño de subtítulos y de configuración de controles.\nTambién renovamos la cronología de CORTEX para que sea más fácil seguir la información durante la investigación.",
    },
    "ver-1-0-2": {
      title: "Ver.1.0.2 ya disponible",
      body: "Corregimos un error que impedía avanzar en algunas misiones iniciales.\nSi no podías avanzar en ese punto, vuelve a intentarlo después de aplicar la actualización.",
    },
    "ver-1-0-1": {
      title: "Actualización de lanzamiento Ver.1.0.1 ya disponible",
      body: "Mejoramos la estabilidad y corregimos algunos textos y escenas.\nAntes de empezar a jugar, actualiza el juego a la versión más reciente.",
    },
    "info-launch-trailer": {
      title: "Tráiler de lanzamiento ya disponible",
      body: "Publicamos el tráiler de lanzamiento, con una historia tras los casos vinculados a los Ghosts y acción vertiginosa que combina hoja, pistola y hackeo.",
      movieTitle: "Tráiler de lanzamiento",
    },
    "info-launch": {
      title: "ECLIPSE: GHOST AWAKENING ya a la venta",
      body: "Ya salió a la venta la aventura de acción y ciencia ficción para un jugador en la que enfrentas los casos de los Ghosts como agente del C.S.B.\nEntre investigaciones y combates vertiginosos, persigue la verdad oculta en la ciudad.",
    },
  },
} satisfies NewsMessages;

export default messages;
