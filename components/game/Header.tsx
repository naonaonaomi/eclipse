"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { gameNavGroups } from "@/lib/game/navigation";
import { gameSite } from "@/lib/game/site";

// ヘッダーB：架空ゲーム世界（公式サイト＆DLC LPで共有）
export default function GameHeader() {
  const [open, setOpen] = useState(false);

  // メニューを開いている間は背面をスクロールさせない
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/90 text-zinc-100 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/game" className="text-lg font-bold tracking-[0.2em]">
          {gameSite.title}
        </Link>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="game-menu"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5"
        >
          <span
            className={`h-px w-6 bg-current transition-transform ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-current transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-current transition-transform ${
              open ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* ハンバーガーメニュー本体 */}
      <div
        id="game-menu"
        hidden={!open}
        className="fixed inset-0 z-40 bg-zinc-950 pt-24"
      >
        {/* リンクを踏んだら閉じる。個々のLinkではなく親で受ける */}
        <nav
          onClick={() => setOpen(false)}
          className="mx-auto flex h-full max-w-6xl flex-col gap-8 overflow-y-auto px-6 pb-16"
        >
          <Link
            href="/game"
            className="text-2xl font-bold tracking-[0.2em] text-zinc-100"
          >
            TOP
          </Link>

          {gameNavGroups.map((group, index) => (
            <ul key={index} className="flex flex-col gap-4">
              {group.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-2xl font-bold tracking-[0.2em] text-zinc-300 transition-colors hover:text-zinc-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}

          <Link
            href="/"
            className="mt-auto text-sm text-zinc-500 transition-colors hover:text-zinc-300"
          >
            ← ポートフォリオへ戻る
          </Link>
        </nav>
      </div>
    </header>
  );
}
