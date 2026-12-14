import type { SystemMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  tagline: ["Combate. Investiga. ", "Descubre la verdad."],
  intro: "Como agente de la División de Crímenes Especiales del C.S.B., sigue el rastro de los casos vinculados a los Ghosts. \nUna aventura de acción y ciencia ficción para un jugador donde la acción vertiginosa y la investigación se cruzan.",
  combat: {
    label: "Combate",
    features: {
      weapons: {
        label: "Armas",
        text: "De cerca, ataca con tu hoja; a los enemigos lejanos, respóndeles con tu pistola. Altérnalas según la distancia y los movimientos de cada enemigo y encadena tus ataques con fluidez.",
        imageAlt: "En un patio de carga, el agente blande su hoja mientras dispara su pistola contra un soldado mecánico.",
      },
      hacking: {
        label: "Hackeo",
        text: "Accede a los equipos del entorno y a los cuerpos cibernéticos de los enemigos para crear oportunidades de ataque. Elige bien tu objetivo y convierte ese instante de descuido en un combo.",
        imageAlt: "La terminal del agente muestra una cámara de vigilancia y la cerradura de una puerta.",
      },
      ghostlink: {
        label: "Enlace Ghost",
        text: "Conéctate por un momento con un Ghost mediante un dispositivo especial y libera sus habilidades. Combina con tus armas un poder que supera los límites del cuerpo y crea combos solo tuyos.",
        imageAlt: "Una luz púrpura recorre el brazo del agente enlazado con un Ghost.",
      },
    },
  },
  investigation: {
    label: "Investigación",
    worldLabel: "Mundo",
    lead: "Del bullicioso centro a las zonas de desechos ilegales y las redes subterráneas. \nSigue las pistas de cada caso y explora una ciudad administrada por IA. \nDescubre rutas e instalaciones ocultas y redes ilegales, y acércate a la verdad a través de los recuerdos que quedaron en la ciudad.",
    scenesLabel: "Elige una imagen de exploración urbana",
    scenes: {
      sky: {
        name: "Ciudad aérea",
        imageAlt: "Estrechos puentes conectan una ciudad que flota sobre las nubes.",
      },
      reservoir: {
        name: "Instalación inundada",
        imageAlt: "Una pasarela con barandas atraviesa el interior de una vieja instalación inundada.",
      },
      outpost: {
        name: "Base del páramo",
        imageAlt: "Paneles solares y edificios bajos se alinean al pie de una montaña teñida por el atardecer.",
      },
      glacier: {
        name: "Puente del glaciar",
        imageAlt: "Un puente colgante cruza un valle de hielo entre montañas nevadas hacia una instalación en la otra orilla.",
      },
      facility: {
        name: "Interior de la instalación",
        imageAlt: "Pasarelas y escaleras rodean un pilar gigantesco en el interior de una instalación.",
      },
    },
  },
  cortex: {
    label: "Córtex",
    imageAlt: "El agente conecta una terminal al brazo de un cuerpo cibernético y examina los registros que quedaron.",
    paragraphs: [
      "La IA de análisis integrado “CORTEX” te ayuda a analizar las pruebas que reúnes. \nVisualiza los movimientos de las personas y la cronología de cada caso.",
      "¿Seguir una contradicción en los registros o ir a un nuevo lugar? \nInterpreta los resultados del análisis y decide qué investigar después.",
    ],
  },
} satisfies SystemMessages;

export default messages;
