// 言語選択と各専用画面への移動を提供する共通固定ヘッダー

"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HiBars3, HiOutlineGlobeAlt, HiXMark } from "react-icons/hi2";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import Crescent from "@/components/eclipse/common/Crescent";
import LanguageModal from "./LanguageModal";
import MenuModal from "./MenuModal";
import { navigationItems } from "@/lib/constants/eclipse-site";
import { localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type Panel = "language" | "menu";

// 共通の見た目
const controlClasses = `cursor-pointer text-white drop-shadow-[0_1px_3px_color-mix(in_srgb,var(--color-black)_60%,transparent)]
  transition-[color] duration-200 hover:text-lime focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! motion-reduce:transition-none aria-expanded:text-lime`;

// スクロール位置の変化を購読する
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });

  return () => window.removeEventListener("scroll", onChange);
}

export default function Header({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "common">;
}) {
  const [openPanel, setOpenPanel] = useState<Panel | null>(null); // 開いている一覧。閉じていれば null
  const headerRef = useRef<HTMLElement>(null);

  // ページを少しでもスクロールしたか
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 0, () => false);

  // 一覧を開閉する
  const toggle = (panel: Panel) => setOpenPanel((current) => (current === panel ? null : panel));

  // ヘッダー外のクリックとEscapeキーで、開いている一覧を閉じる
  useEffect(() => {
    if (!openPanel) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenPanel(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPanel(null);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [openPanel]);

  return (
    <header
      ref={headerRef}
      className="group pointer-events-none fixed top-0 right-0 left-0 z-[100] flex h-[72px] items-center gap-[clamp(24px,3vw,56px)] px-[var(--gutter)] leading-[normal]
        transition-[height,background-color] duration-200 motion-reduce:transition-none desktop:h-[clamp(72px,calc(2.8vw+48px),96px)] desktop:data-[scrolled=true]:pointer-events-auto desktop:data-[scrolled=true]:h-[36px] desktop:data-[scrolled=true]:bg-black/70"
      data-scrolled={scrolled}
    >
      {/* 言語選択 */}
      <div className="pointer-events-auto relative -mt-[8px] -ml-[calc(var(--gutter)_-_12px)] flex-none desktop:mt-0 desktop:ml-0">
        <button
          className={`group/language flex min-h-[44px] min-w-[132px] items-center gap-[9px] text-[14px] font-bold tracking-[.08em] ${controlClasses}
            desktop:min-w-[112px] desktop:text-[clamp(14px,1vw,18px)] desktop:text-black desktop:drop-shadow-none desktop:hover:text-purple desktop:aria-expanded:text-purple desktop:group-data-[scrolled=true]:min-h-[36px] desktop:group-data-[scrolled=true]:text-white desktop:group-data-[scrolled=true]:hover:text-lime desktop:group-data-[scrolled=true]:aria-expanded:text-lime`}
          type="button"
          onClick={() => toggle("language")}
          aria-label={dict.common.language}
          aria-expanded={openPanel === "language"}
          aria-controls="language-menu"
        >
          <HiOutlineGlobeAlt
            className="h-[26px] w-[26px] flex-none desktop:h-[22px] desktop:w-[22px]"
            aria-hidden="true"
          />
          <span>{localeMeta[locale].short}</span>
          {/* 開いている間は半回転して上を向く */}
          <MdOutlineKeyboardArrowDown
            className="-ml-[2px] h-[22px] w-[22px] flex-none transition-[rotate] duration-100 ease-out motion-reduce:transition-none group-aria-expanded/language:rotate-180 desktop:h-[18px] desktop:w-[18px]"
            aria-hidden="true"
          />
        </button>

        <LanguageModal
          locale={locale}
          label={dict.common.language}
          open={openPanel === "language"}
          onSelect={() => setOpenPanel(null)}
        />
      </div>

      {/* デスクトップナビゲーション */}
      <nav
        className="hidden desktop:pointer-events-auto desktop:ml-auto desktop:flex desktop:gap-[clamp(36px,3.2vw,52px)]"
        aria-label="メインナビゲーション"
      >
        {/* 遷移先のページは未実装なので、リンクにせず項目名だけ並べる */}
        {navigationItems.map((item) => (
          <span
            key={item.label}
            className="flex min-h-[44px] items-center text-[clamp(12px,1vw,18px)] font-bold tracking-[.08em] text-white
              transition-[color] duration-200 hover:text-lime motion-reduce:transition-none group-data-[scrolled=true]:min-h-[36px]"
          >
            {item.label}
          </span>
        ))}
      </nav>

      {/* モバイルメニュー。共通の左右の余白に合わせず、画面の右端へ寄せる */}
      <button
        className={`group/menu pointer-events-auto relative -mr-[calc(var(--gutter)_-_16px)] ml-auto flex h-[48px] w-[48px] items-center justify-center ${controlClasses} desktop:hidden`}
        type="button"
        onClick={() => toggle("menu")}
        aria-label={openPanel === "menu" ? dict.common.closeMenu : dict.common.openMenu}
        aria-expanded={openPanel === "menu"}
        aria-controls="mobile-menu"
      >
        {/* アイコンを囲む三日月 */}
        <Crescent className="absolute inset-0" />
        {/* 三本線と×を重ねて置き、開閉のたびに回しながら入れ替える */}
        <HiBars3
          className="absolute h-[26px] w-[26px] translate-x-[3px] transition-[opacity,rotate] duration-100 ease-out motion-reduce:transition-none group-aria-expanded/menu:rotate-90 group-aria-expanded/menu:opacity-0"
          aria-hidden="true"
        />
        <HiXMark
          className="absolute h-[26px] w-[26px] translate-x-[3px] -rotate-90 opacity-0 transition-[opacity,rotate] duration-100 ease-out motion-reduce:transition-none group-aria-expanded/menu:rotate-0 group-aria-expanded/menu:opacity-100"
          aria-hidden="true"
        />
      </button>

      <MenuModal
        label="モバイルナビゲーション"
        open={openPanel === "menu"}
      />
    </header>
  );
}
