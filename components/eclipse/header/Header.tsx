// 言語選択とナビゲーションを置く固定ヘッダー

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type AnimationEvent, type CSSProperties, type FocusEvent, type MouseEvent } from "react";
import { HiBars3BottomRight, HiOutlineGlobeAlt, HiXMark } from "react-icons/hi2";
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowRight } from "react-icons/md";
import { navigationItems, productsPath } from "@/lib/constants/eclipse-site";
import useDismiss from "@/lib/hooks/useDismiss";
import { localePath, locales, localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { scrollToTop } from "@/lib/utils/scroll";
import styles from "./Header.module.css";
import LanguageMenu from "./LanguageMenu";

// 開閉する一覧の種類
type Panel = "language" | "menu";

// 下線を1回走らせる。印は走り終わるまで残す
const sweepHandlers = {
  onMouseEnter: (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.dataset.sweeping = "true";
  },
  onFocus: (event: FocusEvent<HTMLElement>) => {
    if (event.currentTarget.matches(":focus-visible")) event.currentTarget.dataset.sweeping = "true";
  },
  onAnimationEnd: (event: AnimationEvent<HTMLElement>) => {
    delete event.currentTarget.dataset.sweeping;
  },
};

// スクロール位置の変化を購読する
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });

  return () => window.removeEventListener("scroll", onChange);
}

export default function Header({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "common">;
}) {
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname(); // 今のパス。言語のリンクに使う
  const [openPanel, setOpenPanel] = useState<Panel | null>(null); // 開いている一覧
  const languageOpen = openPanel === "language";
  const menuOpen = openPanel === "menu";

  // ページを少しでもスクロールしたか
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 0, () => false);

  // 一覧を開閉する
  const toggle = (panel: Panel) => setOpenPanel((current) => (current === panel ? null : panel));
  const close = useCallback(() => setOpenPanel(null), []);

  // ヘッダーの外のクリックと Escape キーで閉じる
  useDismiss(headerRef, openPanel !== null, close);

  // スマホで一覧を開いている間は後ろのページを止め、PCの幅になったら閉じる
  useEffect(() => {
    if (openPanel === null) return;

    const desktop = window.matchMedia("(min-width: 761px)");
    if (desktop.matches) return;

    document.documentElement.style.overflow = "hidden";
    desktop.addEventListener("change", close);

    return () => {
      document.documentElement.style.overflow = "";
      desktop.removeEventListener("change", close);
    };
  }, [openPanel, close]);

  // 押した項目がこのページにあれば、URLを変えずにそこへ移動する
  // 製品ページで PRODUCTS を押したら、ページの先頭へ戻る
  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    close();

    if (id === "products") {
      if (pathname !== products) return;

      event.preventDefault();
      scrollToTop();
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    if (id === "top") scrollToTop();
    else target.scrollIntoView();
  };

  // 各項目のリンク先
  const home = localePath(locale, "/eclipse");
  const products = localePath(locale, productsPath);
  const hrefOf = (id: string) => {
    if (id === "top") return home;
    if (id === "products") return products;

    return `${home}#${id}`;
  };

  // 製品ページでは PRODUCTS を今いるページとして示す
  const currentOf = (id: string) => (id === "products" && pathname === products ? "page" : undefined);

  return (
    <header
      ref={headerRef}
      className={`group pointer-events-none fixed top-0 right-0 left-0 z-[100] flex h-[72px] items-center gap-[clamp(24px,3vw,56px)] px-[var(--gutter)] leading-[normal]
        ${styles["header"]}
        transition-[height] duration-200 motion-reduce:transition-none
        desktop:h-[clamp(72px,calc(2.8vw+48px),96px)] desktop:px-[1.56vw] desktop:data-[scrolled=true]:pointer-events-auto
        desktop:data-[scrolled=true]:h-[max(38px,1.88vw)]`}
      data-scrolled={scrolled}
    >
      {/* スクロール後の黒い帯 */}
      <span
        className={styles["band"]}
        aria-hidden="true"
      />

      {/* スマホの一覧の後ろに敷く黒 */}
      <span
        className="fixed inset-0 bg-black invisible opacity-0
          transition-[opacity,visibility] duration-200 motion-reduce:transition-none data-[open=true]:visible data-[open=true]:opacity-100
          desktop:hidden"
        data-open={openPanel !== null}
        aria-hidden="true"
      />

      {/* 言語選択 */}
      <div className="pointer-events-auto z-[1] -mt-[8px] -ml-[calc(var(--gutter)_-_12px)] flex-none desktop:relative desktop:mt-0 desktop:ml-0">
        <button
          className={`group/language relative z-[1] flex min-h-[44px] min-w-[132px] items-center text-[14px] font-bold tracking-[.08em] cursor-pointer text-white
            drop-shadow-[0_1px_3px_color-mix(in_srgb,var(--color-black)_60%,transparent)]
            ${pathname === products ? "" : "desktop:text-black desktop:drop-shadow-none desktop:hover:text-purple desktop:aria-expanded:text-purple"}
            transition-[color] duration-200 hover:text-lime focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime!
            motion-reduce:transition-none aria-expanded:text-lime
            desktop:min-w-[5.83vw] desktop:text-[.94vw] desktop:group-data-[scrolled=true]:min-h-[36px] desktop:group-data-[scrolled=true]:text-white
            desktop:group-data-[scrolled=true]:hover:text-lime desktop:group-data-[scrolled=true]:aria-expanded:text-lime`}
          type="button"
          onClick={() => toggle("language")}
          aria-label={dict.common.language}
          aria-expanded={languageOpen}
          aria-controls="language-menu"
          {...sweepHandlers}
        >
          {/* 下線を引く範囲 */}
          <span className={`relative flex items-center gap-[9px] desktop:gap-[.47vw] ${styles["language-line"]}`}>
            <HiOutlineGlobeAlt
              className="h-[26px] w-[26px] flex-none desktop:h-[1.15vw] desktop:w-[1.15vw]"
              aria-hidden="true"
            />
            <span>{localeMeta[locale].short}</span>
            <MdOutlineKeyboardArrowDown
              className="-ml-[2px] h-[22px] w-[22px] flex-none
                transition-[rotate] duration-100 ease-out motion-reduce:transition-none group-aria-expanded/language:rotate-180
                desktop:-ml-[.1vw] desktop:h-[.94vw] desktop:w-[.94vw]"
              aria-hidden="true"
            />
          </span>
        </button>

        {/* 言語の一覧 */}
        <LanguageMenu
          id="language-menu"
          label={dict.common.language}
          open={languageOpen}
          onClose={close}
          className="desktop:top-[calc(100%+10px)] desktop:left-0 desktop:max-h-[calc(100dvh-96px)] desktop:w-[360px]"
        >
          {locales.map((target) => (
            <Link
              key={target}
              className="flex min-h-[calc(44px_+_5.13vw)] items-center px-[12px] py-[8px] text-[4.1vw] tracking-[.04em]
                transition-[color,background-color] duration-200 hover:bg-lime-hover hover:text-black focus-visible:outline-2! focus-visible:outline-offset-4!
                focus-visible:outline-lime! motion-reduce:transition-none aria-[current=page]:bg-lime aria-[current=page]:text-black aria-pressed:bg-lime
                aria-pressed:text-black
                desktop:min-h-[48px] desktop:text-[12px]"
              href={pathname.replace(/^\/[^/]+/, `/${target}`)}
              lang={target}
              aria-current={target === locale ? "page" : undefined}
              onClick={close}
            >
              {localeMeta[target].label}
            </Link>
          ))}
        </LanguageMenu>
      </div>

      {/* PCのナビゲーション */}
      <nav
        className="hidden desktop:pointer-events-auto desktop:ml-auto desktop:flex desktop:gap-[3.13vw]"
        aria-label="メインナビゲーション"
      >
        {navigationItems.map((item) => (
          <Link
            key={item.label}
            href={hrefOf(item.id)}
            className={`relative flex min-h-[44px] items-center font-eclipse-menu text-[.94vw] tracking-[.21vw] text-white
              drop-shadow-[0_1px_3px_color-mix(in_srgb,var(--color-black)_60%,transparent)] ${styles["nav-link"]}
              transition-[color] duration-200 hover:text-lime motion-reduce:transition-none aria-[current=page]:text-lime group-data-[scrolled=true]:min-h-[36px]`}
            aria-current={currentOf(item.id)}
            onClick={(event) => handleNavigate(event, item.id)}
            {...sweepHandlers}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* スマホのメニューを開閉するボタン */}
      <button
        className="group/menu pointer-events-auto z-[1] -mt-[8px] -mr-[calc(var(--gutter)_-_12px)] ml-auto flex min-h-[44px] min-w-[44px] items-center justify-end cursor-pointer
          text-white drop-shadow-[0_1px_3px_color-mix(in_srgb,var(--color-black)_60%,transparent)]
          transition-[color] duration-200 hover:text-lime focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime!
          motion-reduce:transition-none aria-expanded:text-lime
          desktop:hidden"
        type="button"
        onClick={() => toggle("menu")}
        aria-label={menuOpen ? dict.common.closeMenu : dict.common.openMenu}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
      >
        {/* 三本線と× */}
        <span className="relative h-[44px] w-[44px] flex-none">
          <HiBars3BottomRight
            className="absolute inset-0 h-full w-full
              transition-[opacity,rotate] duration-200 ease-out motion-reduce:transition-none group-aria-expanded/menu:rotate-90 group-aria-expanded/menu:opacity-0"
            aria-hidden="true"
          />
          <HiXMark
            className="absolute inset-0 h-full w-full -rotate-90 opacity-0
              transition-[opacity,rotate] duration-200 ease-out motion-reduce:transition-none group-aria-expanded/menu:rotate-0 group-aria-expanded/menu:opacity-100"
            aria-hidden="true"
          />
        </span>
      </button>

      {/* スマホのメニュー */}
      <nav
        id="mobile-menu"
        className="group/nav pointer-events-auto fixed inset-0 flex overflow-y-auto overscroll-contain bg-black px-[var(--gutter)] pt-[72px] pb-[10.26vw] invisible opacity-0
          transition-[opacity,visibility] duration-200 motion-reduce:transition-none data-[open=true]:visible data-[open=true]:opacity-100
          desktop:hidden"
        aria-label="モバイルナビゲーション"
        data-open={menuOpen}
        inert={!menuOpen}
        onClick={(event) => {
          // 項目のない所を押したら閉じる
          if (event.target === event.currentTarget) close();
        }}
      >
        {/* 項目の一覧 */}
        <ul className="mt-[1.54vw] mb-auto flex w-full flex-col">
          {navigationItems.map((item, index) => (
            // --i は現れる順番
            <li
              key={item.label}
              className="flex min-h-[calc(44px_+_5.13vw)] -translate-x-[3.08vw] opacity-0
                transition-[opacity,translate] delay-[calc(var(--i)_*_40ms)] duration-300 ease-[var(--speed)] group-data-[open=true]/nav:translate-x-0
                group-data-[open=true]/nav:opacity-100 motion-reduce:transition-none"
              style={{ "--i": index } as CSSProperties}
            >
              <Link
                href={hrefOf(item.id)}
                className="group/item flex flex-1 items-center gap-[3.59vw] px-[12px] font-eclipse-menu text-[6.15vw] tracking-[.14em] text-white
                  transition-[color] duration-200 hover:text-lime focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime!
                  motion-reduce:transition-none aria-[current=page]:text-lime"
                aria-current={currentOf(item.id)}
                onClick={(event) => handleNavigate(event, item.id)}
              >
                {/* 照準の印 */}
                <span
                  className="relative h-[3.08vw] w-[3.08vw] flex-none border border-lime/60 after:absolute after:inset-[.77vw] after:bg-lime after:opacity-0
                    after:transition-opacity after:duration-200 group-hover/item:after:opacity-100 group-aria-[current=page]/item:after:opacity-100"
                  aria-hidden="true"
                />
                {item.label}

                {/* 右へ伸びる線 */}
                <span
                  className="h-px min-w-0 flex-1 bg-white/20
                    transition-colors duration-200 group-hover/item:bg-lime group-aria-[current=page]/item:bg-lime motion-reduce:transition-none"
                  aria-hidden="true"
                />
                <MdOutlineKeyboardArrowRight
                  className="-ml-[2.05vw] h-[5.13vw] w-[5.13vw] flex-none text-lime"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
