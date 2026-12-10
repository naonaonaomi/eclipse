// ポートフォリオ側のサイト共通定数
export const portfolioSite = {
  title: "Naomi Portfolio",
  author: "Naomi",
  description: "Naomi のポートフォリオサイト。架空ゲーム『ECLIPSE GHOST AWAKENING』公式サイトをはじめ、ゲームのWebサイト制作の作品と、その設計・実装の解説を掲載しています。",
  locale: "ja_JP",       // OGP の言語
  themeColor: "#F5F5F5", // ブラウザの枠の色。globals.css の white と同じ値
  ogImage: { url: "/portfolio/og.jpg", width: 1200, height: 630, alt: "Naomi Portfolio — Game Web Design & Development" },
  // ファビコンとホーム画面用のアイコン
  icons: {
    ico: "/favicon.ico",
    svg: "/portfolio/icons/icon.svg",
    apple: "/portfolio/icons/apple-icon.png",
    app192: "/portfolio/icons/icon-192.png",
    app512: "/portfolio/icons/icon-512.png",
    maskable: "/portfolio/icons/icon-maskable-512.png",
  },
} as const;
