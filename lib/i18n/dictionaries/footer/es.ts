import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "Lanzamiento", value: "Ya disponible" },
    { label: "Jugadores", value: "1" },
    { label: "Género", value: "Acción y aventura de ciencia ficción" },
    { label: "Clasificación", value: "CERO: C (a partir de 15 años)" },
  ],
  platforms: "Plataformas",
  languages: {
    label: "Idiomas",
    value: "Japonés, inglés, francés, italiano, alemán, español, polaco, portugués (Brasil), chino (tradicional y simplificado), coreano, árabe",
  },
  toTop: "Volver arriba",
  notices: [
    "Este sitio es la web promocional de un juego ficticio, creada de forma independiente para un porfolio. No se vende ni se distribuye ningún juego real.",
    "A excepción de las ilustraciones de personajes de la sección «CHARACTER», todas las imágenes de este sitio se han creado con IA generativa.",
    "Los derechos de los nombres de empresas, nombres de productos y logotipos reales pertenecen a sus respectivos titulares. Este sitio no es la web oficial de ninguna de esas empresas ni cuenta con su aprobación o patrocinio. Las referencias a las plataformas forman parte de la ambientación ficticia.",
  ],
} satisfies FooterMessages;

export default messages;
