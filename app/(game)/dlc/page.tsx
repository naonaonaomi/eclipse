// 作品2：DLC配信 LP
export default function DlcLanding() {
  return (
    <div className="bg-white dark:bg-zinc-950">
      {/* ヒーロー（後で差し替え） */}
      <section className="flex h-[60vh] flex-col items-center justify-center gap-4 bg-zinc-800 text-zinc-100">
        <h1 className="text-4xl font-bold tracking-wide">DLC 配信決定</h1>
        <button className="rounded-full bg-white px-6 py-3 font-semibold text-zinc-900">
          今すぐ購入
        </button>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <h2 className="text-2xl font-bold">DLC の魅力</h2>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          作品1に関連したDLCのランディングページ。ここに訴求を追加します。
        </p>
      </section>
    </div>
  );
}
