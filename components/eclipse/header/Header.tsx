// 言語選択と各専用画面への移動を提供する共通固定ヘッダー

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HiBars3, HiOutlineGlobeAlt, HiXMark } from "react-icons/hi2";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import LanguageModal from "./LanguageModal";
import MenuModal from "./MenuModal";
import { navigationItems } from "@/lib/constants/eclipse-site";
import { localeMeta, localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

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
      className="pointer-events-none fixed top-[12px] right-[16px] left-[16px] z-[100] flex h-[48px] items-center gap-[clamp(24px,3vw,56px)] leading-[normal]
        desktop:top-[clamp(12px,1.4vw,24px)] desktop:right-[clamp(16px,2.5vw,48px)] desktop:left-[clamp(16px,2.5vw,48px)]"
    >
      {/* 言語選択 */}
      <div className="pointer-events-auto relative flex-none">
        <button
          className="flex min-h-[44px] min-w-[132px] cursor-pointer items-center gap-[9px] text-[18px] font-bold tracking-[.08em] text-black
            transition-[filter,color,background-color] duration-200 hover:text-purple focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! motion-reduce:transition-none desktop:min-w-[112px] desktop:text-[clamp(14px,1vw,18px)]"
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
        {navigationItems.map((item) => {
          const href = localePath(locale, `/eclipse${item.path}`);
          const active = pathname === href || (
            item.path !== "" && pathname.startsWith(`${href}/`)
          );
          const itemState = active
            ? " after:absolute after:right-[calc(var(--nav-pad)_-_4px)] after:left-[calc(var(--nav-pad)_-_4px)] after:bottom-[2px] after:h-[2px] after:bg-lime after:content-['']"
            : " hover:border-lime-hover";

          return (
            <Link
              key={item.label}
              className={`[--nav-pad:clamp(18px,1.6vw,26px)] relative inline-flex min-h-[44px] items-center border border-transparent px-[var(--nav-pad)] text-[clamp(12px,1vw,18px)] font-bold tracking-[.08em] text-white
                transition-[background-color,border-color] duration-200 hover:bg-lime-hover/15 focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! motion-reduce:transition-none${itemState}`}
              href={href}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* モバイルメニュー */}
      <button
        className="pointer-events-auto ml-auto flex h-[48px] w-[48px] cursor-pointer items-center justify-center text-black
          transition-[filter,color,background-color] duration-200 hover:text-purple focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! motion-reduce:transition-none desktop:hidden"
        type="button"
        onClick={() => {
          setMenuOpen((open) => !open);
          setLanguageOpen(false);
        }}
        aria-label={menuOpen ? dict.common.closeMenu : dict.common.openMenu}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
      >
        {menuOpen ? (
          <HiXMark className="h-[36px] w-[36px] flex-none" aria-hidden="true" />
        ) : (
          <HiBars3 className="h-[36px] w-[36px] flex-none" aria-hidden="true" />
        )}
      </button>

      <MenuModal
        locale={locale}
        label="モバイルナビゲーション"
        open={menuOpen}
        onSelect={() => setMenuOpen(false)}
      />
    </header>
  );
}
