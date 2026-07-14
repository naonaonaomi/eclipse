// 作品1：架空ゲーム公式サイト
export default function GameSite() {
  return (
    <div className="bg-white dark:bg-zinc-950">
      {/* キービジュアル（後で差し替え） */}
      <section className="flex h-[60vh] items-center justify-center bg-zinc-900 text-zinc-100">
        <h1 className="text-4xl font-bold tracking-wide">GAME TITLE</h1>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-bold">最新情報</h2>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          架空ゲームの公式情報ハブ。ここにコンテンツを追加します。
        </p>
      </section>
    </div>
  );
}
