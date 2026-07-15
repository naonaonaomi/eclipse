import Link from "next/link";
import { gameNavGroups } from "@/lib/game/navigation";
import { gameSite } from "@/lib/game/site";

// フッターB：架空ゲーム世界（ロゴ＋ハンバーガーメニューと同じリンクを並べる）
export default function GameFooter() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <Link
            href="/game"
            className="text-lg font-bold tracking-[0.2em] text-zinc-100"
          >
            {gameSite.title}
          </Link>

          <div className="flex flex-wrap gap-x-16 gap-y-8">
            {gameNavGroups.map((group, index) => (
              <ul key={index} className="flex flex-col gap-3 text-sm">
                {group.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-zinc-100"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-zinc-800 pt-6 text-xs">
          <p>{gameSite.copyright}</p>
          <p className="mt-1">{gameSite.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
