import WorkThumbnail from "@/components/portfolio/WorkThumbnail";
import { defaultLocale, localePath } from "@/lib/i18n/config";

// TOP：架空ゲーム公式サイトのサムネと解説を表示。
// ポートフォリオ側は日本語のみなので、作品へは既定ロケールのURLで送る
export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">Works</h1>
      <p className="mt-2 text-black">
        制作した作品です。
      </p>

      <div className="mt-10 flex flex-col gap-6">
        <WorkThumbnail
          href={localePath(defaultLocale, "/eclipse")}
          label="作品"
          title="架空ゲーム公式サイト"
          description="完全オリジナルIPのゲーム公式情報ハブ。"
        />
      </div>

      {/* 作品解説（サムネの下にコンパクトに記載） */}
      <div className="mt-8">
        <div className="space-y-3 text-sm">
          <h3 className="font-semibold">架空ゲーム公式サイト</h3>
          <dl className="space-y-2 text-black">
            <div>
              <dt className="font-medium text-black">コンセプト</dt>
              <dd>ここに解説を書きます。</dd>
            </div>
            <div>
              <dt className="font-medium text-black">設計</dt>
              <dd>ここに解説を書きます。</dd>
            </div>
            <div>
              <dt className="font-medium text-black">実装</dt>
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
            <p className="text-black">ここに自己紹介を書きます。</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold">スキル</h3>
            <p className="text-black">ここにスキルを書きます。</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold">経歴</h3>
            <p className="text-black">ここに経歴を書きます。</p>
          </div>
        </div>
      </section>
    </div>
  );
}
