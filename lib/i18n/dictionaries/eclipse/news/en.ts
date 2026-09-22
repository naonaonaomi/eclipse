import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  items: [
    {
      dateTime: "2025-04-24",
      date: "2025.04.24",
      title: "Ver.1.2 update now available",
      isNew: true,
    },
    {
      dateTime: "2025-04-18",
      date: "2025.04.18",
      title: "BORDERLESS DLC announced",
      isNew: false,
    },
    {
      dateTime: "2025-04-10",
      date: "2025.04.10",
      title: "Scheduled maintenance notice",
      isNew: false,
    },
  ],
} satisfies NewsMessages;

export default messages;
