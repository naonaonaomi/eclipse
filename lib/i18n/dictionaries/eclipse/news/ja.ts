import type { NewsItemText, NewsSlug } from "@/lib/constants/eclipse-news";

const messages = {
  newLabel: "NEW",
  heading: "最新情報",
  carouselLabel: "最新ニュース",
  carouselRole: "カルーセル",
  previous: "前のニュースへ",
  next: "次のニュースへ",
  trackLabel: "ニュース一覧。左右の矢印キーで移動できます",
  scrollbarLabel: "ニュースの横スクロール位置",
  status: "ニュース {current} / {total}", // {current} と {total} は数字に置き換わる
  viewMore: "{title}の詳細を見る",        // {title} は記事タイトルに置き換わる
  backToNews: "ニュース一覧に戻る",
  items: {
    "ver-1-2-echoes": {
      title: "アップデート Ver.1.2「ECHOES」配信開始",
      body: "新エリア「NEXUS-09」、新たなGhost Link、フォトモードなどを追加する大型アップデートを配信しました。",
      imageAlt: "巨大な建造物がそびえる未来都市 NEXUS-09",
    },
    "dlc-fragments-of-you": {
      title: "追加DLC「Fragments of You」配信決定",
      body: "失われた記憶を巡る、新たな物語。\n追加ストーリーDLC「Fragments of You」が10月24日より配信開始。",
      imageAlt: "紫の瞳を持つ白髪のサイボーグの横顔",
    },
    "event-ghost-signal": {
      title: "期間限定イベント「GHOST SIGNAL」開催",
      body: "都市ネットワークに出現した正体不明のGhost Signalを追跡せよ。\n限定ミッションと特別報酬が登場します。",
      imageAlt: "夜の都市に浮かぶ紫の巨大なシグナルを見上げる人物",
    },
    "ver-1-2-patch-notes": {
      title: "Ver.1.2 アップデート内容のお知らせ",
      body: "新エリア・新アクション・Ghost Linkの追加をはじめ、各種機能改善とバランス調整を実施します。",
      imageAlt: "紫に照らされた街を駆ける黒いコートの人物",
    },
    "trailer-fragments-of-you": {
      title: "DLC「Fragments of You」アナウンストレーラー",
      body: "「その記憶は、本当にあなたのものか。」\n新たなGhostを巡る物語。\n最新映像を公開しました。",
      imageAlt: "紫色の光が差し込む暗い都市の風景",
    },
  } satisfies Record<NewsSlug, NewsItemText>,
};

export type NewsMessages = typeof messages;

export default messages;
