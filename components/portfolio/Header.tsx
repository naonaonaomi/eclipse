import Link from "next/link";

// ヘッダーA：ポートフォリオ世界（TOP・解説・プロフィール）
export default function PortfolioHeader() {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex max-w-5xl items-center px-6 py-4">
        <Link href="/" className="font-semibold tracking-tight">
          Naomi / Portfolio
        </Link>
      </div>
    </header>
  );
}
