// 言語選択と各専用画面への移動を提供する共通固定ヘッダー
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HiBars3, HiOutlineGlobeAlt, HiXMark } from "react-icons/hi2";
import { locales, localeMeta, localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Header.module.css";

// デスクトップとモバイルで共通して使うナビゲーション項目
const navigationItems = [
  { label: "TOP", path: "" },
  { label: "DLC", path: "/dlc" },
  { label: "NEWS", path: "/news" },
  { label: "SYSTEM", path: "/system" },
  { label: "MOVIE", path: "/movie" },
  { label: "STORY", path: "/story" },
  { label: "CHARACTERS", path: "/characters" },
  { label: "PRODUCTS", path: "/products" },
  { label: "SUPPORT", path: "/support" },
] as const;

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
    <header ref={headerRef} className={styles["header"]}>
      {/* 言語選択 */}
      <div className={styles["language-control"]}>
        <button
          className={styles["language-toggle"]}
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
            className={styles["globe"]}
            aria-hidden="true"
          />
          <span>{localeMeta[locale].short}</span>
          <span className={styles["chevron"]} aria-hidden="true"></span>
        </button>

        <nav
          id="language-menu"
          className={styles["language-menu"]}
          aria-label={dict.common.language}
          hidden={!languageOpen}
        >
          {locales.map((target) => (
            <Link
              key={target}
              href={pathname.replace(/^\/[^/]+/, `/${target}`)}
              lang={target}
              aria-current={target === locale ? "page" : undefined}
              onClick={() => setLanguageOpen(false)}
            >
              {localeMeta[target].label}
            </Link>
          ))}
        </nav>
      </div>

      {/* デスクトップナビゲーション */}
      <nav className={styles["desktop-nav"]} aria-label="メインナビゲーション">
        {navigationItems.map((item) => {
          const href = localePath(locale, `/eclipse${item.path}`);
          const active = pathname === href || (
            item.path !== "" && pathname.startsWith(`${href}/`)
          );

          return (
            <Link
              key={item.label}
              className={active ? styles["active"] : undefined}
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
        className={styles["menu-toggle"]}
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
          <HiXMark aria-hidden="true" />
        ) : (
          <HiBars3 aria-hidden="true" />
        )}
      </button>

      <nav
        id="mobile-menu"
        className={styles["menu"]}
        aria-label="モバイルナビゲーション"
        hidden={!menuOpen}
      >
        {navigationItems.map((item) => (
          <Link
            key={item.label}
            href={localePath(locale, `/eclipse${item.path}`)}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
