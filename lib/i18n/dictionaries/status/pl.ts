import type { StatusMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  notFound: {
    label: "Nie znaleziono strony",
    heading: "Ta strona chyba zmieniła się w Ghost",
    body: "Adres URL mógł się zmienić albo strona została usunięta. \nWróć na stronę główną i poszukaj jej stamtąd.",
  },
  error: {
    label: "Wystąpił błąd",
    heading: "AI chyba zignorowała polecenia",
    body: "Wystąpił tymczasowy problem. \nOdczekaj chwilę i spróbuj ponownie.",
  },
  toTop: "STRONA GŁÓWNA",
} satisfies StatusMessages;

export default messages;
