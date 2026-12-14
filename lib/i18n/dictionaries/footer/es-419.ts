import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "Lanzamiento", value: "Ya disponible" },
    { label: "Jugadores", value: "1" },
    { label: "Género", value: "Acción y aventura de ciencia ficción" },
    { label: "Clasificación", value: "CERO: C (mayores de 15 años)" },
  ],
  platforms: "Plataformas",
  languages: {
    label: "Idiomas",
    value: "Japonés, inglés, francés, italiano, alemán, español, polaco, portugués (Brasil), chino (tradicional y simplificado), coreano, árabe",
  },
  toTop: "Volver arriba",
  notices: [
    "Este sitio es un sitio promocional de un juego ficticio, creado de forma independiente para un portafolio. No se vende ni se distribuye ningún juego real.",
    "Con excepción de las ilustraciones de personajes de la sección “CHARACTER”, todas las imágenes de este sitio fueron creadas con IA generativa.",
    "Los derechos de los nombres de empresas, nombres de productos y logotipos reales pertenecen a sus respectivos titulares. Este sitio no es un sitio oficial de ninguna de esas empresas y no cuenta con su aprobación ni su patrocinio. La información sobre plataformas forma parte de la ambientación ficticia.",
  ],
} satisfies FooterMessages;

export default messages;
