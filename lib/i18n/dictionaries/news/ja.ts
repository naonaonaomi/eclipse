import type { NewsCategory, NewsItemText, NewsSlug, NewsState } from "@/lib/constants/news";

// カテゴリの名前。絞り込みのボタンとHEROの見出しに出す
const categories: Record<NewsCategory, string> = {
  UPDATE: "アップデート",
  DLC:    "追加コンテンツ",
  INFO:   "お知らせ",
  EVENT:  "イベント・キャンペーン",
};

// 記事の今の状況の名前。カードの画像の上に出す
const states: Record<NewsState, string> = {
  ended: "終了",
};

// 記事ごとのタイトルと本文。並び順は lib/constants/news.ts に合わせる
// {date:+N} は公開日の N 日後の日付に、{year:+N} はその年に置き換わる
const items: Record<NewsSlug, NewsItemText> = {
  "ver-1-2-echoes": {
    title: "Ver.1.2「ECHOES」配信開始",
    body: "新エリア、GHOSTLINK能力、フォトモードを追加。戦闘と操作性も改善しました。\n全対応機種で配信中。新エリアは本編クリア後に開放されます。",
  },
  "dlc-fragments-of-you-date": {
    title: "追加ストーリーDLC「Fragments of You」{year:+44}年{date:+44}配信決定",
    body: "失われた記憶を巡る追加ストーリーDLCの配信日が決定しました。\n本編とは異なる事件から、Ghostを巡る新たな物語が始まります。",
    movieTitle: "追加ストーリーDLC「Fragments of You」配信日決定トレーラー",
  },
  "ver-1-2-announce": {
    title: "Ver.1.2「ECHOES」{date:+18}配信予定",
    body: "新エリア、GHOSTLINK能力、フォトモードを追加する無料アップデートを{date:+18}に配信予定です。\n配信時には改善・調整内容もお知らせします。",
    movieTitle: "Ver.1.2「ECHOES」アップデートトレーラー",
  },
  "dlc-fragments-of-you-reveal": {
    title: "追加ストーリーDLC「Fragments of You」発表",
    body: "持ち主のいない記憶を追う、新たな捜査が始まります。\n追加ストーリーDLCの配信日は、後日お知らせします。",
  },
  "event-steam-sale": {
    title: "Steam版ゲーム本編 20％OFFセール（{date:+0}〜{date:+13}）",
    body: "期間中、Steam版ゲーム本編を通常価格から20％OFFで販売しました。",
  },
  "ver-1-1-2": {
    title: "Ver.1.1.2 配信開始",
    body: "一部の状況でCORTEXの解析結果が表示されなくなる不具合を修正しました。\nあわせて、一部エリアの動作安定性を改善しています。",
  },
  "dlc-csb-field-colors": {
    title: "無料外観DLC「C.S.B. FIELD COLORS」配信開始",
    body: "捜査官ジャケットに新たなカラーバリエーションを追加しました。\n外観のみが変わるDLCで、能力値への影響はありません。",
  },
  "info-cortex-analysis": {
    title: "捜査パート紹介映像「CORTEX ANALYSIS」公開",
    body: "証拠の収集から、CORTEXによる足取り・時系列の解析までをゲームプレイ映像で紹介します。\n戦闘とは異なる、本作の捜査の流れをご覧いただけます。",
    movieTitle: "捜査パート紹介「CORTEX ANALYSIS」",
  },
  "dlc-neon-veil-pack": {
    title: "外観DLC「NEON VEIL PACK」配信開始",
    body: "夜の都市をイメージした捜査官の衣装と武器外観を追加しました。\n外観のみが変わるDLCで、戦闘性能への影響はありません。",
  },
  "ver-1-1-1": {
    title: "Ver.1.1.1 配信開始",
    body: "戦闘中にロックオン対象が意図せず切り替わる不具合を修正しました。\nCORTEXの結果表示とマップの目的地案内も調整しています。",
  },
  "info-weapons-hacking": {
    title: "アクション紹介映像「WEAPONS & HACKING」公開",
    body: "ブレードによる接近戦、ハンドガンによる射撃、敵や設備へのハッキングを紹介します。\n攻撃をつなげて戦況を切り開く、本作のアクションを確認できます。",
    movieTitle: "アクション紹介「WEAPONS & HACKING」",
  },
  "ver-1-1": {
    title: "Ver.1.1 配信開始",
    body: "字幕サイズと操作設定の選択肢を拡充しました。\nCORTEXの時系列表示も見直し、捜査中に情報を追いやすくしています。",
  },
  "ver-1-0-2": {
    title: "Ver.1.0.2 配信開始",
    body: "序盤の一部ミッションで進行できなくなる不具合を修正しました。\n該当箇所で止まっていた方は、アップデート適用後に再度お試しください。",
  },
  "ver-1-0-1": {
    title: "発売日アップデート Ver.1.0.1 配信開始",
    body: "動作安定性を向上し、一部のテキストと演出を修正しました。\nプレイを始める前に、ゲームを最新バージョンへ更新してください。",
  },
  "info-launch-trailer": {
    title: "ローンチトレーラー公開",
    body: "Ghostが関わる事件を追う物語と、ブレード・銃・ハッキングを組み合わせた高速アクションを収めた発売記念映像を公開しました。",
    movieTitle: "ローンチトレーラー",
  },
  "info-launch": {
    title: "『ECLIPSE: GHOST AWAKENING』発売",
    body: "C.S.B.の捜査官としてGhost事件に挑む、シングルプレイのSFアクションアドベンチャーが発売しました。\n捜査と高速戦闘の先で、都市に隠された真相を追ってください。",
  },
};

const messages = {
  newLabel: "NEW",
  carouselLabel: "最新ニュース",
  carouselRole: "カルーセル",
  trackLabel: "ニュース一覧。左右の矢印キーで移動できます",
  scrollbarLabel: "ニュースの横スクロール位置",
  filterLabel: "カテゴリで絞り込む",
  allCategories: "すべて", // 絞り込みを外すボタンの名前
  categories,
  states,
  status: "ニュース {current} / {total}", // {current} と {total} は数字に置き換わる
  viewerOpen: "記事を拡大する",          // カードを押すボタンの読み上げ。後ろに記事名が付く
  pageTitle: "ニュース",                 // ニュースページの名前
  moreLink: "もっと見る",                // TOPページからニュースページへのリンク
  resultStatus: "{category}：{count}件", // 絞り込んだ結果の読み上げ
  items,
};

export type NewsMessages = typeof messages;

export default messages;
