import Link from "next/link";

// ヘッダーB：架空ゲーム世界（公式サイト＆LPで共有）
export default function GameHeader() {
  return (
    <header className="bg-zinc-950 text-zinc-100">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/game" className="text-lg font-bold tracking-wide">
          GAME TITLE
        </Link>
        <nav className="flex gap-6 text-sm text-zinc-300">
          <Link href="/game">公式サイト</Link>
          <Link href="/dlc">DLC</Link>
          <Link href="/">← ポートフォリオへ</Link>
        </nav>
      </div>
    </header>
  );
}
