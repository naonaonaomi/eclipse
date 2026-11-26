// 言語選択と各専用画面への移動を提供する共通固定ヘッダー

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { HiBars3, HiOutlineGlobeAlt, HiXMark } from "react-icons/hi2";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import Modal, { modalItemClasses } from "@/components/eclipse/common/Modal";
import { navigationItems } from "@/lib/constants/eclipse-site";
import useDismiss from "@/lib/hooks/useDismiss";
import { scrollToTop } from "@/lib/utils/scroll";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Header.module.css";

type Panel = "language" | "menu";

// 白文字の薄い影
const whiteTextShadow = "drop-shadow-[0_1px_3px_color-mix(in_srgb,var(--color-black)_60%,transparent)]";

// 共通の見た目
const controlClasses = `cursor-pointer text-white ${whiteTextShadow}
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
  const pathname = usePathname(); // 今のパス。言語を切り替えるリンクで、言語部分を差し替える元になる

  // ページを少しでもスクロールしたか
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 0, () => false);

  // 一覧を開閉する
  const toggle = (panel: Panel) => setOpenPanel((current) => (current === panel ? null : panel));
  const close = useCallback(() => setOpenPanel(null), []);

  // URLに #products などを付けずに、押した項目の場所へ移動する
  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    close();
    event.preventDefault();

    // TOPだけは、決まった時間で先頭へ戻す
    if (id === "top") {
      scrollToTop();
      return;
    }

    document.getElementById(id)?.scrollIntoView();
  };

  // ヘッダー外のクリックとEscapeキーで、開いている一覧を閉じる
  useDismiss(headerRef, openPanel !== null, close);

  // 言語選択とナビゲーション項目の下線を走らせる。印は走り終わるまで残すので、途中でマウスを離しても最後まで流れる
  const startSweep = (target: HTMLElement) => {
    target.dataset.sweeping = "true";
  };

  return (
    <header
      ref={headerRef}
      className={`group pointer-events-none fixed top-0 right-0 left-0 z-[100] flex h-[72px] items-center gap-[clamp(24px,3vw,56px)] px-[var(--gutter)] leading-[normal] ${styles["header"]}
        transition-[height] duration-200 motion-reduce:transition-none desktop:h-[clamp(72px,calc(2.8vw+48px),96px)] desktop:data-[scrolled=true]:pointer-events-auto desktop:data-[scrolled=true]:h-[max(38px,1.88vw)]`}
      data-scrolled={scrolled}
    >
      {/* スクロール後の黒い帯 */}
      <span
        className={styles["band"]}
        aria-hidden="true"
      />

      {/* 言語選択 */}
      <div className="pointer-events-auto -mt-[8px] -ml-[calc(var(--gutter)_-_12px)] flex-none desktop:relative desktop:mt-0 desktop:ml-0">
        <button
          className={`group/language flex min-h-[44px] min-w-[132px] items-center text-[14px] font-bold tracking-[.08em] ${controlClasses}
            desktop:min-w-[5.83vw] desktop:text-[.94vw] desktop:text-black desktop:drop-shadow-none desktop:hover:text-purple desktop:aria-expanded:text-purple desktop:group-data-[scrolled=true]:min-h-[36px] desktop:group-data-[scrolled=true]:text-white desktop:group-data-[scrolled=true]:hover:text-lime desktop:group-data-[scrolled=true]:aria-expanded:text-lime`}
          type="button"
          onClick={() => toggle("language")}
          aria-label={dict.common.language}
          aria-expanded={openPanel === "language"}
          aria-controls="language-menu"
          onMouseEnter={(event) => startSweep(event.currentTarget)}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) startSweep(event.currentTarget);
          }}
          onAnimationEnd={(event) => delete event.currentTarget.dataset.sweeping}
        >
          {/* 下線を引く範囲 */}
          <span className={`relative flex items-center gap-[9px] desktop:gap-[.47vw] ${styles["language-line"]}`}>
            <HiOutlineGlobeAlt
              className="h-[26px] w-[26px] flex-none desktop:h-[1.15vw] desktop:w-[1.15vw]"
              aria-hidden="true"
            />
            <span>{localeMeta[locale].short}</span>
            <MdOutlineKeyboardArrowDown
              className="-ml-[2px] h-[22px] w-[22px] flex-none transition-[rotate] duration-100 ease-out motion-reduce:transition-none group-aria-expanded/language:rotate-180 desktop:-ml-[.1vw] desktop:h-[.94vw] desktop:w-[.94vw]"
              aria-hidden="true"
            />
          </span>
        </button>

        {/* 言語の一覧 */}
        <Modal
          id="language-menu"
          label={dict.common.language}
          open={openPanel === "language"}
          className="absolute top-full left-[var(--gutter)] max-h-[calc(100dvh-88px)] w-[min(360px,calc(100%_-_var(--gutter)_*_2))] desktop:top-[calc(100%+10px)] desktop:left-0 desktop:max-h-[calc(100dvh-96px)] desktop:w-[360px]"
        >
          {locales.map((target) => (
            <Link
              key={target}
              className={`text-[12px] tracking-[.04em] ${modalItemClasses}`}
              href={pathname.replace(/^\/[^/]+/,`/${target}`)}
              lang={target}
              aria-current={target === locale ? "page" : undefined}
              onClick={close}
            >
              {localeMeta[target].label}
            </Link>
          ))}
        </Modal>
      </div>

      {/* デスクトップナビゲーション */}
      <nav
        className="hidden desktop:pointer-events-auto desktop:ml-auto desktop:flex desktop:gap-[3.13vw]"
        aria-label="メインナビゲーション"
      >
        {navigationItems.map((item) => (
          <a
            key={item.label}
            href={`#${item.id}`}
            className={`relative flex min-h-[44px] items-center font-eclipse-menu text-[.94vw] tracking-[.21vw] text-white ${whiteTextShadow} ${styles["nav-link"]}
              transition-[color] duration-200 hover:text-lime motion-reduce:transition-none group-data-[scrolled=true]:min-h-[36px]`}
            onClick={(event) => handleNavigate(event, item.id)}
            onMouseEnter={(event) => startSweep(event.currentTarget)}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible")) startSweep(event.currentTarget);
            }}
            onAnimationEnd={(event) => delete event.currentTarget.dataset.sweeping}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* モバイルメニュー */}
      <button
        className={`group/menu pointer-events-auto relative -mr-[calc(var(--gutter)_-_16px)] ml-auto flex h-[48px] w-[48px] items-center justify-center ${controlClasses} desktop:hidden`}
        type="button"
        onClick={() => toggle("menu")}
        aria-label={openPanel === "menu" ? dict.common.closeMenu : dict.common.openMenu}
        aria-expanded={openPanel === "menu"}
        aria-controls="mobile-menu"
      >
        {/* アイコンを囲む機械の輪 */}
        <span
          className={styles["menu-ring"]}
          aria-hidden="true"
        />
        {/* 三本線と× */}
        <HiBars3
          className="absolute h-[26px] w-[26px] transition-[opacity,rotate] duration-100 ease-out motion-reduce:transition-none group-aria-expanded/menu:rotate-90 group-aria-expanded/menu:opacity-0"
          aria-hidden="true"
        />
        <HiXMark
          className="absolute h-[26px] w-[26px] -rotate-90 opacity-0 transition-[opacity,rotate] duration-100 ease-out motion-reduce:transition-none group-aria-expanded/menu:rotate-0 group-aria-expanded/menu:opacity-100"
          aria-hidden="true"
        />
      </button>

      {/* モバイルメニューの一覧 */}
      <Modal
        id="mobile-menu"
        label="モバイルナビゲーション"
        open={openPanel === "menu"}
        className="pointer-events-auto absolute top-full right-[var(--gutter)] left-[var(--gutter)] max-h-[calc(100dvh-88px)]"
      >
        {navigationItems.map((item) => (
          <a
            key={item.label}
            href={`#${item.id}`}
            className={`font-eclipse-menu text-[13px] tracking-[.14em] ${modalItemClasses}`}
            onClick={(event) => handleNavigate(event, item.id)}
          >
            {item.label}
          </a>
        ))}
      </Modal>
    </header>
  );
}
