const messages = {
  newLabel: "NEW",
  items: [
    {
      dateTime: "2025-04-24", 
      date: "2025.04.24",
      title: "Ver.1.2 アップデート配信のお知らせ",
      isNew: true,
    },
    {
      dateTime: "2025-04-18",
      date: "2025.04.18",
      title: "DLC「BORDERLESS」配信決定",
      isNew: false,
    },
    {
      dateTime: "2025-04-10",
      date: "2025.04.10",
      title: "メンテナンス実施のお知らせ",
      isNew: false,
    },
  ],
};

export type NewsMessages = typeof messages;

export default messages;
