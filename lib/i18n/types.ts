// UI文言の型。ここに項目を足すと、全 base ロケールの JSON が
// 型エラーになって「訳し漏れ」がビルド時に分かる
export type Dictionary = {
  nav: {
    top: string;
    news: string;
    dlc: string;
    story: string;
    characters: string;
    system: string;
    movie: string;
    products: string;
  };
  common: {
    more: string;
    language: string;
    backToPortfolio: string;
    // ハンバーガーボタンの読み上げ用。見た目には出ない
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    series: string;
    subtitle: string;
    // {version} を差し込む
    updateBadge: string;
    buyNow: string;
    watchPv: string;
    taglineFirst: string;
    taglineSecond: string;
    taglineDescription: string;
    available: string;
    updateCopy: string;
    buyCaption: string;
    newsUpdate: string;
    newsDlc: string;
    newsMaintenance: string;
  };
  sections: {
    dlc: SectionLabel;
    news: SectionLabel;
    system: SectionLabel;
    movie: SectionLabel;
    story: SectionLabel;
    characters: SectionLabel;
    products: SectionLabel;
    support: SectionLabel;
  };
  news: {
    categories: {
      update: string;
      event: string;
      maintenance: string;
    };
    backToList: string;
  };
  dlc: {
    listCaption: string;
    // {date} を差し込む
    releasedOn: string;
    viewLp: string;
    featuresTitle: string;
    buyNow: string;
    backToList: string;
  };
  characters: {
    backToList: string;
  };
  story: {
    keywordsTitle: string;
  };
  products: {
    recommended: string;
    viewDetails: string;
    buy: string;
    disclaimer: string;
  };
  support: {
    faqTitle: string;
    specsTitle: string;
    specsMinimum: string;
    specsRecommended: string;
    seriesTitle: string;
  };
  footer: {
    disclaimer: string;
  };
};

// 見出しの大きなラテン文字（NEWS）と、その下に添える短い説明
type SectionLabel = {
  title: string;
  caption: string;
};
