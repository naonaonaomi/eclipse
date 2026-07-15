import WorkThumbnail from "@/components/portfolio/WorkThumbnail";
import { defaultLocale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";

// TOP：架空サイト＆LPのサムネを横並び表示。
// ポートフォリオ側は日本語のみなので、作品へは既定ロケールのURLで送る
export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Works</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        制作した2つの作品です。
      </p>

      <div className="mt-10 flex flex-col gap-6 sm:flex-row">
        <WorkThumbnail
          href={localePath(defaultLocale, "/game")}
          label="作品1"
          title="架空ゲーム公式サイト"
          description="完全オリジナルIPのゲーム公式情報ハブ。"
        />
        <WorkThumbnail
          href={localePath(defaultLocale, "/game/dlc/twilight-corridor")}
          label="作品2"
          title="DLC配信 LP"
          description="作品1に関連したDLCのランディングページ。"
        />
      </div>

      {/* 作品解説（サムネの下にコンパクトに記載） */}
      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <div className="space-y-3 text-sm">
          <h3 className="font-semibold">作品1 — 架空ゲーム公式サイト</h3>
          <dl className="space-y-2 text-zinc-600 dark:text-zinc-400">
            <div>
              <dt className="font-medium text-zinc-800 dark:text-zinc-200">コンセプト</dt>
              <dd>ここに解説を書きます。</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-800 dark:text-zinc-200">設計</dt>
              <dd>ここに解説を書きます。</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-800 dark:text-zinc-200">実装</dt>
              <dd>ここに解説を書きます。</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="font-semibold">作品2 — DLC配信 LP</h3>
          <dl className="space-y-2 text-zinc-600 dark:text-zinc-400">
            <div>
              <dt className="font-medium text-zinc-800 dark:text-zinc-200">コンセプト</dt>
              <dd>ここに解説を書きます。</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-800 dark:text-zinc-200">設計</dt>
              <dd>ここに解説を書きます。</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-800 dark:text-zinc-200">実装</dt>
              <dd>ここに解説を書きます。</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* プロフィール（Worksの下に表示） */}
      <section className="mt-20">
        <h2 className="text-3xl font-bold tracking-tight">Profile</h2>

        <div className="mt-8 space-y-8">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">プロフィール</h3>
            <p className="text-zinc-600 dark:text-zinc-400">ここに自己紹介を書きます。</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold">スキル</h3>
            <p className="text-zinc-600 dark:text-zinc-400">ここにスキルを書きます。</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold">経歴</h3>
            <p className="text-zinc-600 dark:text-zinc-400">ここに経歴を書きます。</p>
          </div>
        </div>
      </section>
    </div>
  );
}
