import type { NewsItemText, NewsSlug } from "@/lib/constants/eclipse-news";

// 記事ごとのタイトルと本文。並び順は lib/constants/eclipse-news.ts に合わせる
// {date:+N} は公開日の N 日後の日付に、{month:+N} はその月に置き換わる
const items: Record<NewsSlug, NewsItemText> = {
  "ver-1-2-echoes": {
    title: "アップデート Ver.1.2「ECHOES」配信開始",
    body: "新エリア「NEXUS-09」、新たなGHOSTLINK能力、フォトモードなどを追加する大型アップデートを配信しました。",
  },
  "dlc-fragments-of-you": {
    title: "追加DLC「Fragments of You」配信決定",
    body: "失われた記憶を巡る、新たな物語。\n追加ストーリーDLC「Fragments of You」が{date:+44}より配信開始。",
  },
  "event-ghost-signal": {
    title: "期間限定イベント「GHOST SIGNAL」開催",
    body: "都市ネットワークに出現した正体不明のGhost Signalを追跡せよ。\n限定ミッションと特別報酬が登場します。",
  },
  "ver-1-2-patch-notes": {
    title: "Ver.1.2 アップデート内容のお知らせ",
    body: "新エリア・新アクション・GHOSTLINK能力の追加をはじめ、各種機能改善とバランス調整を実施します。",
  },
  "trailer-fragments-of-you": {
    title: "DLC「Fragments of You」アナウンストレーラー公開",
    body: "「その記憶は、本当にあなたのものですか？」\n新たなGhostを巡る物語を描いた最新映像を公開しました。",
  },
  "event-eclipse-transmission": {
    title: "公式番組「ECLIPSE TRANSMISSION」{date:+2}配信決定",
    body: "{date:+2}20時より、今後の展開をお届けする公式番組を配信します。\n追加ストーリーDLCの初公開映像もお見逃しなく。",
  },
  "dlc-story-reveal": {
    title: "追加ストーリーDLC、{date:+3}に初公開",
    body: "都市に残された、持ち主のいない記憶。\nその断片から始まる新たな物語を、{date:+3}の公式番組で初公開します。",
  },
  "media-ghost-voice-interview": {
    title: "開発者インタビュー「Ghostの声が生まれるまで」公開",
    body: "記憶の断片から生まれた存在を、どのように音で表現したのか。\nGhostの声と効果音に込めた工夫を、制作陣が語ります。",
  },
  "campaign-limited-sale": {
    title: "期間限定セール開催。本編ダウンロード版が20％OFF",
    body: "{date:+0}から{date:+13}まで、本編ダウンロード版が20％OFF。\n対象ストアと商品情報は、詳細ページをご確認ください。",
  },
  "movie-between-human-and-tool": {
    title: "世界観紹介映像「人間と、道具のあいだ」公開",
    body: "人間に似た姿を持ちながら、法的には「道具」とされるアンドロイド。\n都市の日常を通して、本作の世界に横たわる境界を描きます。",
  },
  "ver-1-1-2": {
    title: "アップデート Ver.1.1.2 配信のお知らせ",
    body: "CORTEXの解析結果を表示できなくなる不具合を修正しました。\nあわせて、一部エリアの動作安定性を改善しています。",
  },
  "media-concept-art-city": {
    title: "コンセプトアート特集「管理された都市の設計」公開",
    body: "整然とした都市機構と、その隙間に広がる人々の暮らし。\n初期スケッチとゲーム画面から、美術設定の変遷を紹介します。",
  },
  "dlc-csb-field-colors": {
    title: "無料外観DLC「C.S.B. FIELD COLORS」配信開始",
    body: "捜査官ジャケットに、新たなカラーバリエーションを追加。\n能力値はそのままに、自分好みの装いで捜査を楽しめます。",
  },
  "goods-artbook-archives-of-eclipse": {
    title: "公式アートブック「ARCHIVES OF ECLIPSE」予約受付開始",
    body: "都市や義体、Ghostの設定資料を収録した公式アートブックが登場。\n{date:+57}の発売に向け、本日より予約受付を開始します。",
  },
  "event-lost-frequency": {
    title: "期間限定ミッション「LOST FREQUENCY」配信開始",
    body: "違法廃棄区画から届く、差出人不明の救難信号。\n{date:+0}から{date:+17}まで、シングルプレイ専用の特別捜査に挑戦できます。",
  },
  "goods-csb-apparel": {
    title: "C.S.B.捜査装備をモチーフにしたアパレルが登場",
    body: "C.S.B.仕様のTシャツとジャケットが登場。\n{date:+25}まで予約受付中。商品は{month:+100}より順次発送予定です。",
  },
  "movie-cortex-analysis": {
    title: "ゲームプレイ映像「CORTEX ANALYSIS」公開",
    body: "人物の足取り、事件の時系列、記録の矛盾。\n統合解析AI「CORTEX」と証拠を読み解き、真相へ近づく捜査パートを紹介します。",
  },
  "campaign-city-fragments": {
    title: "スクリーンショット投稿企画「CITY FRAGMENTS」開催",
    body: "捜査の途中で見つけた、忘れられない都市の風景を募集します。\n各機種の撮影機能で参加可能。応募は{date:+20}まで。",
  },
  "media-battle-designer-interview": {
    title: "バトルデザイナーインタビュー公開",
    body: "「斬る・撃つ・ハックする」を、ひと続きのアクションへ。\nスピード感と戦略性を両立させる戦闘設計に迫ります。",
  },
  "game-world-guide-city-ai": {
    title: "世界観ガイド「都市AIが管理する日常」公開",
    body: "交通、医療、治安までを支える都市AI。\n人間とアンドロイドが共存する社会を、街の風景とともに紹介します。",
  },
  "game-what-is-ghost": {
    title: "捜査記録「Ghostとは何か」公開",
    body: "記憶と感情の断片から生まれたデジタル生命体、Ghost。\nその特徴と、アンドロイドへの同期がもたらす変化を紹介します。",
  },
  "dlc-neon-veil-pack-release": {
    title: "外観DLC「NEON VEIL PACK」配信開始",
    body: "夜の都市をイメージした衣装と武器外観が登場。\n能力値はそのままに、ネオンをまとったスタイルで戦闘を楽しめます。",
  },
  "ver-1-1-1": {
    title: "アップデート Ver.1.1.1 配信のお知らせ",
    body: "戦闘中にロックオン対象が意図せず切り替わる現象を修正しました。\nCORTEXの解析結果の表示と、マップの目的地案内も調整しています。",
  },
  "campaign-player-survey": {
    title: "プレイヤーアンケート実施のお知らせ",
    body: "戦闘、捜査、操作性など、プレイヤーの皆さまのご意見を募集します。\n回答期間は{date:+14}まで。今後の改善に役立ててまいります。",
  },
  "dlc-neon-veil-pack-announce": {
    title: "外観DLC「NEON VEIL PACK」{date:+7}配信決定",
    body: "捜査官用の新衣装と武器外観を収録した追加パックを、{date:+7}に配信します。\n収録内容と着用イメージを公開しました。",
  },
  "event-behind-the-city": {
    title: "設定資料展「BEHIND THE CITY」開催決定",
    body: "都市のコンセプトアートや義体の設計画を展示する設定資料展を開催します。\n開催期間は{date:+25}から{date:+33}まで。",
  },
  "game-ghostlink-guide": {
    title: "GHOSTLINK活用ガイド「武器とつなぐ、Ghostの力」公開",
    body: "特殊デバイスでGhostと接続し、その能力を戦闘に引き出す。\n武器と組み合わせた連携の基本と、場面に応じた使い分けを紹介します。",
  },
  "event-csb-training": {
    title: "タイムアタック企画「C.S.B. TRAINING」開催",
    body: "指定の訓練ミッションで、自分のベストタイムに挑戦。\n{date:+0}から{date:+14}まで、クリアタイムとプレイ動画を募集します。",
  },
  "movie-weapons-hacking": {
    title: "アクション紹介映像「WEAPONS & HACKING」公開",
    body: "ブレードとハンドガンの使い分けから、ハッキングへ。\n周囲の設備や敵の義体へアクセスし、攻撃の好機をつくるアクションを紹介します。",
  },
  "media-scenario-team-talk": {
    title: "シナリオチーム対談「存在を証明するものは何か」公開",
    body: "人間、アンドロイド、Ghost。\nそれぞれの視点を描くうえで大切にしたことを、物語の核心に触れずに紹介します。",
  },
  "ver-1-1": {
    title: "アップデート Ver.1.1 配信開始",
    body: "字幕サイズの選択肢や操作設定を拡充しました。\nCORTEXの時系列表示の改善など、快適なプレイを支える機能を追加しています。",
  },
  "goods-ghostlink-keyholder": {
    title: "「GHOSTLINKデバイス」アクリルキーホルダー発売",
    body: "Ghostとの接続に使う特殊デバイスが、アクリルキーホルダーに。\n作中の画面表示を取り入れたデザインで、本日発売。",
  },
  "movie-city-exploration": {
    title: "都市探索映像「AIに管理された都市の、その裏側へ」公開",
    body: "繁華街から違法廃棄区画、地下ネットワークまで。\n捜査の舞台となる街並みと、その奥に隠された経路や施設を紹介します。",
  },
  "campaign-launch-wallpapers": {
    title: "発売記念デジタル壁紙を無料配布",
    body: "キービジュアルと都市のコンセプトアートを使用した壁紙を公開しました。\nPC用・スマートフォン用を無料配布中です。",
  },
  "goods-soundtrack": {
    title: "オリジナル・サウンドトラック配信開始",
    body: "都市の静寂を描くアンビエントから、戦闘を彩る電子音楽まで。\n本作の楽曲を収録したサウンドトラックを配信しました。",
  },
  "media-director-message": {
    title: "開発ディレクターから発売記念メッセージ",
    body: "本作を手に取ってくださった皆さまへ。\n開発ディレクターより、作品に込めた想いと発売記念メッセージをお届けします。",
  },
  "game-beginners-guide": {
    title: "初心者ガイド「捜査官としての第一歩」公開",
    body: "証拠の探し方から、ブレード・ハンドガン・ハッキングの基本まで。\n初めてプレイする方に向けて、序盤の捜査に役立つポイントを紹介します。",
  },
  "ver-1-0-2": {
    title: "アップデート Ver.1.0.2 配信のお知らせ",
    body: "序盤の一部ミッションで進行できなくなる不具合を修正しました。\n対象となる状況と修正内容は、詳細ページをご確認ください。",
  },
  "game-launch": {
    title: "『ECLIPSE: GHOST AWAKENING』本日発売",
    body: "斬る。撃つ。駆ける。ハックする。\nGhostが関わる事件を追う、SFサイバーパンク・アクションアドベンチャーが本日発売。",
  },
  "movie-launch-trailer": {
    title: "ローンチトレーラー公開",
    body: "存在を証明するものは何か。\n捜査官が出会う事件とGhost、そして高速アクションを収めた発売記念映像を公開しました。",
  },
  "ver-1-0-1": {
    title: "発売日アップデート Ver.1.0.1 配信のお知らせ",
    body: "快適にプレイいただくための発売日アップデートを配信しました。\n動作安定性の向上と、一部テキスト・演出の修正を行っています。",
  },
  "event-welcome-to-eclipse": {
    title: "発売記念番組「WELCOME TO ECLIPSE」本日配信",
    body: "本日20時より、開発チームによる実機プレイを配信します。\n物語の核心に触れずに、捜査と戦闘の魅力をご紹介します。",
  },
  "dlc-deluxe-upgrade-pack": {
    title: "デラックスアップグレードパック配信開始",
    body: "限定外観とデジタルアートブックを収録した追加パックを配信しました。\nデラックスエディションとの重複購入にご注意ください。",
  },
  "campaign-launch-giveaway": {
    title: "発売記念プレゼントキャンペーン開催",
    body: "フォロー＆リポストで、抽選で30名様にオリジナルポスターをプレゼント。\n応募期間は{date:+0}から{date:+14}までです。",
  },
  "goods-launch-merch": {
    title: "発売記念オフィシャルグッズ販売開始",
    body: "ロゴステッカー、キービジュアルポスター、C.S.B.ピンバッジが登場。\n公式オンラインストアにて販売を開始しました。",
  },
};

const messages = {
  newLabel: "NEW",
  carouselLabel: "最新ニュース",
  carouselRole: "カルーセル",
  trackLabel: "ニュース一覧。左右の矢印キーで移動できます",
  scrollbarLabel: "ニュースの横スクロール位置",
  filterLabel: "カテゴリで絞り込む",
  status: "ニュース {current} / {total}", // {current} と {total} は数字に置き換わる
  items,
};

export type NewsMessages = typeof messages;

export default messages;
