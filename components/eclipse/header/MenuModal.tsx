// ヘッダーのモバイル用ナビゲーションモーダル。各専用画面へのリンクを並べる

import Link from "next/link";
import { navigationItems } from "@/lib/constants/eclipse-site";
import { localePath, type Locale } from "@/lib/i18n/config";

export default function MenuModal({ locale, label, open, onSelect }: {
  locale: Locale;       // リンク先に付ける言語
  label: string;        // スクリーンリーダー向けの名前
  open: boolean;        // 開いているか
  onSelect: () => void; // 項目を選んだあとに閉じる
}) {
  return (
    <nav
      id="mobile-menu"
      className="pointer-events-auto fixed top-[72px] right-[16px] left-[16px] z-[101] grid max-h-[calc(100dvh-88px)] grid-cols-2 overflow-y-auto px-[20px] pt-[12px] pb-[20px]
        border-t-2 border-t-lime bg-black/95 text-white shadow-[0_16px_48px_color-mix(in_srgb,var(--color-black)_35%,transparent)]"
      aria-label={label}
      hidden={!open}
    >
      {navigationItems.map((item) => (
        <Link
          key={item.label}
          className="flex min-h-[52px] items-center border-b border-b-white/15 text-[13px] font-bold tracking-[.14em]
            transition-[filter,color,background-color] duration-200 hover:text-lime hover:brightness-[1.15] focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! motion-reduce:transition-none"
          href={localePath(locale, `/eclipse${item.path}`)}
          onClick={onSelect}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
