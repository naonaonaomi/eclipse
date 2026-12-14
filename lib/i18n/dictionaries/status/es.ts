import type { StatusMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  notFound: {
    label: "Página no encontrada",
    heading: "Parece que esta página se ha vuelto un Ghost",
    body: "Puede que la URL haya cambiado o que la página se haya eliminado. \nVuelve a la página de inicio y búscala desde allí.",
  },
  error: {
    label: "Se ha producido un error",
    heading: "Parece que la IA ha ignorado las órdenes",
    body: "Se ha producido un problema temporal. \nEspera un momento y vuelve a intentarlo.",
  },
  toTop: "VOLVER AL INICIO",
} satisfies StatusMessages;

export default messages;
