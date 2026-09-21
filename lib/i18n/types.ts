// UI文言の型。ここに項目を足すと、全 base ロケールの JSON が
// 型エラーになって「訳し漏れ」がビルド時に分かる
export type Dictionary = {
  common: {
    language: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    subtitle: string;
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
};
