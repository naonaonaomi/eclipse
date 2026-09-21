"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavLink } from "@/lib/eclipse/shared/navigation";
import { gameSite } from "@/lib/eclipse/shared/site";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";

// ヘッダーB：架空ゲーム世界（公式サイト＆DLC LPで共有）
type Props = {
  locale: Locale;
  navGroups: NavLink[][];
  labels: {
    top: string;
    language: string;
    backToPortfolio: string;
    openMenu: string;
    closeMenu: string;
  };
};

// 開けるパネルは同時にひとつ。片方を開くともう片方が閉じる
type Panel = "menu" | "language" | null;

export default function GameHeader(props: Props) {
  const pathname = usePathname();
  // The game landing page renders its header inside the hero artwork.
  if (pathname.replace(/\/$/, "") === `/${props.locale}/eclipse`) return null;
  return <InteriorGameHeader {...props} />;
}

function InteriorGameHeader({ locale, navGroups, labels }: Props) {
  const [panel, setPanel] = useState<Panel>(null);
  const pathname = usePathname();

  const menuOpen = panel === "menu";
  const languageOpen = panel === "language";

  // メニューを開いている間は背面をスクロールさせない
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  // Esc でどちらのパネルも閉じる
  useEffect(() => {
    if (panel === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPanel(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [panel]);

  const toggle = (target: Exclude<Panel, null>) =>
    setPanel((prev) => (prev === target ? null : target));

  // 今いるページのまま言語だけ差し替える。/ja/eclipse/news -> /en-US/eclipse/news
  const pathForLocale = (target: Locale) => {
    const segments = pathname.split("/");
    segments[1] = target;
    return segments.join("/");
  };

  return (
    <header className="sticky top-0 z-50 text-ink-900">
      {/* バー本体。backdrop-blur はこの内側だけに付ける。
          header 側に付けると fixed の基準がヘッダーの箱になり、
          オーバーレイが画面全体を覆えなくなる */}
      <div className="relative z-50 bg-ink-50/90 backdrop-blur">
        {/* 言語パネルはこのコンテナの右端に合わせる。ボタン基準にすると
            狭い画面でパネルが画面外へはみ出す */}
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href={`/${locale}/eclipse`}
            className="text-lg font-bold tracking-[0.2em]"
          >
            {gameSite.title}
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => toggle("language")}
              aria-expanded={languageOpen}
              aria-controls="language-menu"
              className="flex items-center gap-2 border border-ink-300 px-3 py-2 text-xs tracking-[0.2em] whitespace-nowrap text-ink-700 transition-colors hover:border-primary-400 hover:text-accent-600"
            >
              <span className="sm:hidden">{localeMeta[locale].short}</span>
              <span className="hidden sm:inline">
                {localeMeta[locale].label}
              </span>
              <span aria-hidden="true" className="text-[0.6rem]">
                ▼
              </span>
            </button>

            {/* ハンバーガー */}
            <button
              type="button"
              onClick={() => toggle("menu")}
              aria-expanded={menuOpen}
              aria-controls="game-menu"
              aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
            >
              <span
                className={`h-px w-6 bg-current transition-transform ${
                  menuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-6 bg-current transition-opacity ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-px w-6 bg-current transition-transform ${
                  menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>

          {/* 言語パネル。16言語まで増えたら段組みで折り返る */}
          <div
            id="language-menu"
            hidden={!languageOpen}
            className="absolute end-6 top-full z-50 mt-3 w-[min(100%-3rem,26rem)] border border-ink-200 bg-ink-50 p-5"
          >
            <p className="text-xs tracking-[0.3em] text-ink-500">
              {labels.language}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {locales.map((target) => (
                <li key={target}>
                  <Link
                    href={pathForLocale(target)}
                    lang={target}
                    onClick={() => setPanel(null)}
                    aria-current={target === locale ? "true" : undefined}
                    className={`text-sm transition-colors hover:text-accent-600 ${
                      target === locale ? "text-ink-900" : "text-ink-500"
                    }`}
                  >
                    {localeMeta[target].label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 言語パネルの外側クリックで閉じる。バーの外に置かないと
          backdrop-blur に閉じ込められて画面全体を覆えない */}
      {languageOpen && (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setPanel(null)}
          className="fixed inset-0 z-40 cursor-default"
        />
      )}

      {/* ハンバーガーメニュー本体 */}
      <div
        id="game-menu"
        hidden={!menuOpen}
        className="fixed inset-0 z-40 bg-ink-50 pt-24"
      >
        {/* リンクを踏んだら閉じる。個々のLinkではなく親で受ける */}
        <nav
          onClick={() => setPanel(null)}
          className="mx-auto flex h-full max-w-6xl flex-col gap-8 overflow-y-auto px-6 pb-16"
        >
          <Link
            href={`/${locale}/eclipse`}
            className="text-2xl font-bold tracking-[0.2em] text-ink-900"
          >
            {labels.top}
          </Link>

          {navGroups.map((group, index) => (
            <ul key={index} className="flex flex-col gap-4">
              {group.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-2xl font-bold tracking-[0.2em] text-ink-700 transition-colors hover:text-ink-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}

          <Link
            href="/"
            className="mt-auto text-sm text-ink-500 transition-colors hover:text-ink-700"
          >
            {labels.backToPortfolio}
          </Link>
        </nav>
      </div>
    </header>
  );
}
