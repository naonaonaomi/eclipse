import type { SystemMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  tagline: ["Lucha. Investiga. ", "Descubre la verdad."],
  intro: "Como agente de la División de Delitos Especiales del C.S.B., sigue la pista de los casos relacionados con los Ghosts. \nUna aventura de acción y ciencia ficción para un jugador en la que se cruzan la acción trepidante y la investigación.",
  combat: {
    label: "Combate",
    features: {
      weapons: {
        label: "Armas",
        text: "De cerca, ataca con la hoja; a distancia, responde con la pistola. Alterna entre ambas según el alcance y los movimientos del enemigo y encadena tus ataques con fluidez.",
        imageAlt: "Agente que da un tajo con la hoja mientras dispara la pistola contra un robot de combate en un depósito de mercancías.",
      },
      hacking: {
        label: "Hackeo",
        text: "Accede a las instalaciones cercanas y a los cuerpos cibernéticos de los enemigos para crear ocasiones de ataque. Elige bien tu objetivo y convierte ese instante de descuido en un combo.",
        imageAlt: "Un terminal del C.S.B. muestra una cámara de vigilancia y la cerradura de una puerta.",
      },
      ghostlink: {
        label: "Vínculo Ghost",
        text: "Conéctate temporalmente a un Ghost mediante un dispositivo especial y despierta sus habilidades. Combina con tus armas un poder que supera los límites del cuerpo y crea combos solo tuyos.",
        imageAlt: "Una luz púrpura recorre el brazo de quien se ha vinculado con un Ghost.",
      },
    },
  },
  investigation: {
    label: "Investigación",
    worldLabel: "Mundo",
    lead: "De las zonas de ocio a los vertederos ilegales y las redes subterráneas. \nSigue las pistas de cada caso y explora una ciudad gestionada por la IA. \nDescubre rutas ocultas, instalaciones y redes ilegales, y acércate a la verdad a través de los recuerdos que perduran en la ciudad.",
    scenesLabel: "Elige una imagen de exploración urbana",
    scenes: {
      sky: {
        name: "Ciudad aérea",
        imageAlt: "Unas pasarelas estrechas unen una ciudad que flota sobre las nubes.",
      },
      reservoir: {
        name: "Instalación inundada",
        imageAlt: "Una pasarela con barandilla atraviesa el interior de una vieja instalación anegada.",
      },
      outpost: {
        name: "Base del páramo",
        imageAlt: "Paneles solares y edificios bajos se alinean al pie de una montaña teñida por el atardecer.",
      },
      glacier: {
        name: "Puente del glaciar",
        imageAlt: "Un puente colgante cruza un desfiladero de hielo en las montañas nevadas y lleva a una instalación en la otra orilla.",
      },
      facility: {
        name: "Interior del complejo",
        imageAlt: "Pasarelas y escaleras rodean un pilar gigantesco en el interior de una instalación.",
      },
    },
  },
  cortex: {
    label: "Córtex",
    imageAlt: "Agente que conecta un terminal al brazo de un cuerpo cibernético y examina los registros que conserva.",
    paragraphs: [
      "La IA de análisis integrado «CORTEX» te ayuda a analizar las pruebas que reúnes. \nVisualiza los movimientos de las personas y la cronología del caso.",
      "¿Seguir una contradicción en los registros o dirigirte a un nuevo lugar? \nInterpreta el análisis y decide qué investigar a continuación.",
    ],
  },
} satisfies SystemMessages;

export default messages;
