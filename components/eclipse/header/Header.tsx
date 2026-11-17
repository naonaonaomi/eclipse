// 言語選択と各専用画面への移動を提供する共通固定ヘッダー

"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HiBars3, HiOutlineGlobeAlt, HiXMark } from "react-icons/hi2";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import Crescent from "@/components/eclipse/common/Crescent";
import LanguageModal from "./LanguageModal";
import MenuModal from "./MenuModal";
import { navigationItems } from "@/lib/constants/eclipse-site";
import { localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

// スクロール位置の変化を購読する
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });

  return () => window.removeEventListener("scroll", onChange);
}

export default function Header({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Pick<Dictionary, "common">;
}) {
  const pathname = usePathname();
  const [languageOpen, setLanguageOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // ページを少しでもスクロールしたか。PCではしている間、ヘッダーを低くし、黒い半透明の地と白い文字にする
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 0, () => false);

  // ヘッダー外のクリックとEscapeキーで開いているメニューを閉じる
  useEffect(() => {
    if (!languageOpen && !menuOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setLanguageOpen(false);
        setMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLanguageOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [languageOpen, menuOpen]);

  return (
    <header
      ref={headerRef}
      className="group pointer-events-none fixed top-0 right-0 left-0 z-[100] flex h-[72px] items-center gap-[clamp(24px,3vw,56px)] px-[16px] leading-[normal]
        transition-[height,background-color] duration-200 motion-reduce:transition-none desktop:h-[clamp(72px,calc(2.8vw+48px),96px)] desktop:px-[clamp(16px,2.5vw,48px)] desktop:data-[scrolled=true]:pointer-events-auto desktop:data-[scrolled=true]:h-[36px] desktop:data-[scrolled=true]:bg-black/70"
      data-scrolled={scrolled}
    >
      {/* 言語選択 */}
      <div className="pointer-events-auto relative flex-none">
        <button
          className="flex min-h-[44px] min-w-[132px] cursor-pointer items-center gap-[9px] text-[18px] font-bold tracking-[.08em] text-white drop-shadow-[0_1px_3px_color-mix(in_srgb,var(--color-black)_60%,transparent)]
            transition-[filter,color,background-color] duration-200 hover:text-lime focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! motion-reduce:transition-none
            desktop:min-w-[112px] desktop:text-[clamp(14px,1vw,18px)] desktop:text-black desktop:drop-shadow-none desktop:hover:text-purple desktop:group-data-[scrolled=true]:min-h-[36px] desktop:group-data-[scrolled=true]:text-white desktop:group-data-[scrolled=true]:hover:text-lime"
          type="button"
          onClick={() => {
            setLanguageOpen((open) => !open);
            setMenuOpen(false);
          }}
          aria-label={dict.common.language}
          aria-expanded={languageOpen}
          aria-controls="language-menu"
        >
          <HiOutlineGlobeAlt
            className="h-[26px] w-[26px] flex-none desktop:h-[22px] desktop:w-[22px]"
            aria-hidden="true"
          />
          <span>{localeMeta[locale].short}</span>
          <MdOutlineKeyboardArrowDown
            className="-ml-[2px] h-[22px] w-[22px] flex-none desktop:h-[18px] desktop:w-[18px]"
            aria-hidden="true"
          />
        </button>

        <LanguageModal
          locale={locale}
          pathname={pathname}
          label={dict.common.language}
          open={languageOpen}
          onSelect={() => setLanguageOpen(false)}
        />
      </div>

      {/* デスクトップナビゲーション */}
      <nav
        className="hidden
          desktop:pointer-events-auto desktop:ml-auto desktop:flex desktop:items-center desktop:justify-end desktop:whitespace-nowrap"
        aria-label="メインナビゲーション"
      >
        {/* 遷移先のページは未実装なので、リンクにせず項目名だけ並べる */}
        {navigationItems.map((item) => (
          <span
            key={item.label}
            className="[--nav-pad:clamp(18px,1.6vw,26px)] relative inline-flex min-h-[44px] items-center border border-transparent px-[var(--nav-pad)] text-[clamp(12px,1vw,18px)] font-bold tracking-[.08em] text-white
              transition-[background-color,border-color] duration-200 hover:border-lime-hover hover:bg-lime-hover/15 motion-reduce:transition-none group-data-[scrolled=true]:min-h-[36px]"
          >
            {item.label}
          </span>
        ))}
      </nav>

      {/* モバイルメニュー */}
      <button
        className="pointer-events-auto relative ml-auto flex h-[48px] w-[48px] cursor-pointer items-center justify-center text-white drop-shadow-[0_1px_3px_color-mix(in_srgb,var(--color-black)_60%,transparent)]
          transition-[filter,color,background-color] duration-200 hover:text-lime focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! motion-reduce:transition-none desktop:hidden"
        type="button"
        onClick={() => {
          setMenuOpen((open) => !open);
          setLanguageOpen(false);
        }}
        aria-label={menuOpen ? dict.common.closeMenu : dict.common.openMenu}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
      >
        {/* アイコンを囲む三日月 */}
        <Crescent className="absolute inset-0" />
        {menuOpen ? (
          <HiXMark className="h-[26px] w-[26px] flex-none translate-x-[3px]" aria-hidden="true" />
        ) : (
          <HiBars3 className="h-[26px] w-[26px] flex-none translate-x-[3px]" aria-hidden="true" />
        )}
      </button>

      <MenuModal
        label="モバイルナビゲーション"
        open={menuOpen}
      />
    </header>
  );
}
