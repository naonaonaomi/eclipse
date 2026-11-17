// ヘッダーの言語切り替えモーダル。今のパスの言語部分だけを差し替えたリンクを並べる

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";

export default function LanguageModal({ locale, label, open, onSelect }: {
  locale: Locale;       // 表示中の言語
  label: string;        // スクリーンリーダー向けの名前
  open: boolean;        // 開いているか
  onSelect: () => void; // 言語を選んだあとに閉じる
}) {
  const pathname = usePathname(); // 今のパス。言語部分を差し替える元になる

  return (
    <nav
      id="language-menu"
      className="absolute top-[calc(100%+10px)] left-0 grid max-h-[calc(100dvh-76px)] w-[min(360px,calc(100vw_-_var(--gutter)_*_2))] grid-cols-2 gap-px overflow-y-auto p-[8px]
        border-t-2 border-t-lime bg-black/94 text-white shadow-[0_16px_48px_color-mix(in_srgb,var(--color-black)_35%,transparent)] desktop:max-h-[min(68vh,560px)]"
      aria-label={label}
      hidden={!open}
    >
      {locales.map((target) => (
        <Link
          key={target}
          className="flex min-h-[48px] items-center px-[12px] py-[8px] text-[12px] tracking-[.04em]
            transition-[color,background-color] duration-200 hover:bg-lime-hover hover:text-black focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! motion-reduce:transition-none aria-[current=page]:bg-lime aria-[current=page]:text-black"
          href={pathname.replace(/^\/[^/]+/, `/${target}`)}
          lang={target}
          aria-current={target === locale ? "page" : undefined}
          onClick={onSelect}
        >
          {localeMeta[target].label}
        </Link>
      ))}
    </nav>
  );
}
