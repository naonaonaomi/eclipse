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
    EVENT:  "EVENTOS Y PROMOS",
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
      title: "Ver.1.2 «ECHOES» ya disponible",
      body: "Añade una nueva zona, habilidades de GHOSTLINK y un modo foto. También mejoran el combate y los controles.\nYa disponible en todas las plataformas. La nueva zona se desbloquea al completar la historia principal.",
    },
    "dlc-fragments-of-you-date": {
      title: "El DLC de historia «Fragments of You» llega el {date:+44} de {year:+44}",
      body: "Ya hay fecha de lanzamiento para el DLC de historia sobre los recuerdos perdidos.\nUn caso ajeno al juego principal da comienzo a una nueva historia en torno a los Ghosts.",
      movieTitle: "Tráiler de fecha del DLC de historia «Fragments of You»",
    },
    "ver-1-2-announce": {
      title: "Ver.1.2 «ECHOES» llegará el {date:+18}",
      body: "El {date:+18} llegará una actualización gratuita con una nueva zona, habilidades de GHOSTLINK y un modo foto.\nLas mejoras y los ajustes se anunciarán con el lanzamiento.",
      movieTitle: "Tráiler de la actualización Ver.1.2 «ECHOES»",
    },
    "dlc-fragments-of-you-reveal": {
      title: "Anunciado el DLC de historia «Fragments of You»",
      body: "Comienza una nueva investigación tras unos recuerdos que no pertenecen a nadie.\nLa fecha de lanzamiento del DLC de historia se anunciará más adelante.",
    },
    "event-steam-sale": {
      title: "20 % de descuento en la versión de Steam ({date:+0} – {date:+13})",
      body: "Durante la promoción, el juego base para Steam estuvo a la venta con un 20 % de descuento sobre su precio habitual.",
    },
    "ver-1-1-2": {
      title: "Ver.1.1.2 ya disponible",
      body: "Se ha corregido un error por el que, en ciertas situaciones, no se mostraban los resultados de análisis de CORTEX.\nTambién se ha mejorado la estabilidad en algunas zonas.",
    },
    "dlc-csb-field-colors": {
      title: "DLC cosmético gratuito «C.S.B. FIELD COLORS» ya disponible",
      body: "Añade nuevas variantes de color para la chaqueta de agente.\nEste DLC solo cambia la apariencia y no afecta a los atributos.",
    },
    "info-cortex-analysis": {
      title: "Publicado el vídeo de investigación «CORTEX ANALYSIS»",
      body: "Este vídeo de juego muestra desde la recogida de pruebas hasta el análisis de movimientos y cronologías con CORTEX.\nDescubre cómo se desarrolla la investigación, más allá del combate.",
      movieTitle: "Presentación de la investigación «CORTEX ANALYSIS»",
    },
    "dlc-neon-veil-pack": {
      title: "DLC cosmético «NEON VEIL PACK» ya disponible",
      body: "Añade atuendos de agente y aspectos de armas inspirados en la ciudad de noche.\nEste DLC solo cambia la apariencia y no afecta al rendimiento en combate.",
    },
    "ver-1-1-1": {
      title: "Ver.1.1.1 ya disponible",
      body: "Se ha corregido un error por el que el objetivo fijado cambiaba sin querer durante el combate.\nTambién se han ajustado la pantalla de resultados de CORTEX y la guía de destino del mapa.",
    },
    "info-weapons-hacking": {
      title: "Publicado el vídeo de acción «WEAPONS & HACKING»",
      body: "Este vídeo presenta el combate cuerpo a cuerpo con la hoja, los disparos con la pistola y el hackeo de enemigos e instalaciones.\nDescubre una acción que encadena ataques para cambiar el curso del combate.",
      movieTitle: "Presentación de la acción «WEAPONS & HACKING»",
    },
    "ver-1-1": {
      title: "Ver.1.1 ya disponible",
      body: "Se han ampliado las opciones de tamaño de los subtítulos y de configuración de controles.\nTambién se ha revisado la cronología de CORTEX para que sea más fácil seguir la información durante la investigación.",
    },
    "ver-1-0-2": {
      title: "Ver.1.0.2 ya disponible",
      body: "Se ha corregido un error que impedía avanzar en algunas de las primeras misiones.\nSi te quedaste sin poder avanzar en ese punto, inténtalo de nuevo tras instalar la actualización.",
    },
    "ver-1-0-1": {
      title: "Actualización de lanzamiento Ver.1.0.1 ya disponible",
      body: "Se ha mejorado la estabilidad y se han corregido algunos textos y secuencias.\nActualiza el juego a la última versión antes de empezar a jugar.",
    },
    "info-launch-trailer": {
      title: "Publicado el tráiler de lanzamiento",
      body: "Ya está aquí el tráiler de lanzamiento, con una historia de casos relacionados con los Ghosts y una acción trepidante que combina hoja, pistola y hackeo.",
      movieTitle: "Tráiler de lanzamiento",
    },
    "info-launch": {
      title: "ECLIPSE: GHOST AWAKENING ya a la venta",
      body: "Ya está a la venta la aventura de acción y ciencia ficción para un jugador en la que te enfrentas a los casos Ghost como agente del C.S.B.\nEntre investigaciones y combates trepidantes, persigue la verdad que oculta la ciudad.",
    },
  },
} satisfies NewsMessages;

export default messages;
