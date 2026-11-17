// ヘッダーのモバイル用ナビゲーションモーダル。メニュー項目を並べる

import { navigationItems } from "@/lib/constants/eclipse-site";

export default function MenuModal({ label, open }: {
  label: string; // スクリーンリーダー向けの名前
  open: boolean; // 開いているか
}) {
  return (
    <nav
      id="mobile-menu"
      className="pointer-events-auto absolute top-full right-[var(--gutter)] left-[var(--gutter)] z-[101] grid max-h-[calc(100dvh-88px)] grid-cols-2 gap-px overflow-y-auto p-[8px]
        border-t-2 border-t-lime bg-black/95 text-white shadow-[0_16px_48px_color-mix(in_srgb,var(--color-black)_35%,transparent)]"
      aria-label={label}
      hidden={!open}
    >
      {/* 遷移先のページは未実装なので、リンクにせず項目名だけ並べる */}
      {navigationItems.map((item) => (
        <span
          key={item.label}
          className="flex min-h-[48px] items-center px-[12px] py-[8px] text-[13px] font-bold tracking-[.14em]
            transition-[filter,color,background-color] duration-200 hover:bg-lime-hover hover:text-black motion-reduce:transition-none"
        >
          {item.label}
        </span>
      ))}
    </nav>
  );
}
