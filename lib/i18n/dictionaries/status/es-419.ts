import type { StatusMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  notFound: {
    label: "Página no encontrada",
    heading: "Parece que esta página se volvió un Ghost",
    body: "Es posible que la URL haya cambiado o que la página se haya eliminado. \nVuelve a la página principal y búscala desde allí.",
  },
  error: {
    label: "Ocurrió un error",
    heading: "Parece que la IA ignoró sus órdenes",
    body: "Se produjo un problema temporal. \nEspera un momento y vuelve a intentarlo.",
  },
  toTop: "IR AL INICIO",
} satisfies StatusMessages;

export default messages;
