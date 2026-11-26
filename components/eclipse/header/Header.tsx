// 言語選択と各専用画面への移動を提供する共通固定ヘッダー

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { HiBars3BottomRight, HiOutlineGlobeAlt, HiXMark } from "react-icons/hi2";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { navigationItems } from "@/lib/constants/eclipse-site";
import useDismiss from "@/lib/hooks/useDismiss";
import { scrollToTop } from "@/lib/utils/scroll";
import { locales, localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Header.module.css";
import LanguageMenu, { languageMenuItemClasses } from "./LanguageMenu";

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
  const menuOpen = openPanel === "menu";

  // モバイルメニューを開いている間は、後ろのページをスクロールさせない。PCの幅に広がったら閉じる
  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 761px)");
    document.documentElement.style.overflow = "hidden";
    desktop.addEventListener("change", close);

    return () => {
      document.documentElement.style.overflow = "";
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen, close]);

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
        <LanguageMenu
          id="language-menu"
          label={dict.common.language}
          open={openPanel === "language"}
          className="absolute top-full left-[var(--gutter)] max-h-[calc(100dvh-88px)] w-[min(360px,calc(100%_-_var(--gutter)_*_2))] desktop:top-[calc(100%+10px)] desktop:left-0 desktop:max-h-[calc(100dvh-96px)] desktop:w-[360px]"
        >
          {locales.map((target) => (
            <Link
              key={target}
              className={`text-[12px] tracking-[.04em] ${languageMenuItemClasses}`}
              href={pathname.replace(/^\/[^/]+/,`/${target}`)}
              lang={target}
              aria-current={target === locale ? "page" : undefined}
              onClick={close}
            >
              {localeMeta[target].label}
            </Link>
          ))}
        </LanguageMenu>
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

      {/* モバイルメニューを開閉するボタン */}
      <button
        className={`group/menu pointer-events-auto -mt-[8px] -mr-[calc(var(--gutter)_-_12px)] ml-auto flex min-h-[44px] min-w-[44px] items-center justify-end ${controlClasses} desktop:hidden`}
        type="button"
        onClick={() => toggle("menu")}
        aria-label={menuOpen ? dict.common.closeMenu : dict.common.openMenu}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
      >
        {/* 三本線と×。同じ場所に重ね、開閉で回しながら入れ替える */}
        <span className="relative h-[44px] w-[44px] flex-none">
          <HiBars3BottomRight
            className="absolute inset-0 h-full w-full transition-[opacity,rotate] duration-200 ease-out motion-reduce:transition-none group-aria-expanded/menu:rotate-90 group-aria-expanded/menu:opacity-0"
            aria-hidden="true"
          />
          <HiXMark
            className="absolute inset-0 h-full w-full -rotate-90 opacity-0 transition-[opacity,rotate] duration-200 ease-out motion-reduce:transition-none group-aria-expanded/menu:rotate-0 group-aria-expanded/menu:opacity-100"
            aria-hidden="true"
          />
        </span>
      </button>

      {/* モバイルメニュー。画面全体を覆い、ヘッダーのボタンより後ろに敷く */}
      <nav
        id="mobile-menu"
        className="group/overlay pointer-events-auto invisible fixed inset-0 -z-[1] flex overflow-y-auto overscroll-contain bg-black/95 px-[var(--gutter)] pt-[72px] pb-[10.26vw] opacity-0
          transition-[opacity,visibility] duration-200 motion-reduce:transition-none data-[open=true]:visible data-[open=true]:opacity-100 desktop:hidden"
        aria-label="モバイルナビゲーション"
        data-open={menuOpen}
        inert={!menuOpen}
        onClick={(event) => {
          // 項目のない所を押したら閉じる
          if (event.target === event.currentTarget) close();
        }}
      >
        {/* モバイルメニューの一覧 */}
        <ul className="m-auto flex flex-col gap-[2.05vw]">
          {navigationItems.map((item, index) => (
            // 開くと、上の項目から順に浮かび上がる
            <li
              key={item.label}
              className="translate-y-[3.08vw] opacity-0
                transition-[opacity,translate] duration-300 ease-[var(--speed)] motion-reduce:transition-none group-data-[open=true]/overlay:translate-y-0 group-data-[open=true]/overlay:opacity-100"
              style={{ transitionDelay: menuOpen ? `${index * 40}ms` : "0ms" }}
            >
              <a
                href={`#${item.id}`}
                className="flex min-h-[44px] items-center gap-[4.1vw] font-eclipse-menu text-[6.15vw] tracking-[.14em] text-white
                  transition-[color] duration-200 hover:text-lime focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! motion-reduce:transition-none"
                onClick={(event) => handleNavigate(event, item.id)}
              >
                {/* 通し番号 */}
                <span
                  className="text-[3.08vw] tracking-[.1em] text-lime"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
