// ロゴ、言語選択、メニューを置く固定ヘッダー

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent } from "react";
import { HiBars3BottomRight, HiOutlineGlobeAlt, HiXMark } from "react-icons/hi2";
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowRight } from "react-icons/md";
import { gameSite, navigationItems, productsPath } from "@/lib/constants/eclipse-site";
import useDismiss from "@/lib/hooks/useDismiss";
import { localePath, locales, localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { scrollToTop } from "@/lib/utils/scroll";

// 開閉する一覧の種類
type Panel = "language" | "menu";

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
  const pathname = usePathname(); // 今のパス

  // TOPページと製品ページのパス。今そのページにいるかも持っておく
  const home = localePath(locale, "/eclipse");
  const products = localePath(locale, productsPath);
  const onHome = pathname === home;
  const onProducts = pathname === products;

  // 開いている一覧。メニューと言語の一覧は、どちらか片方だけを開く
  const [openPanel, setOpenPanel] = useState<Panel | null>(null);
  const languageOpen = openPanel === "language";
  const menuOpen = openPanel === "menu";

  // ページを少しでもスクロールしたか
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 0, () => false);

  // 一覧を開閉する
  const toggle = (panel: Panel) => setOpenPanel((current) => (current === panel ? null : panel));
  const close = useCallback(() => setOpenPanel(null), []);

  // 一覧の、項目のない所を押したら閉じる
  const closeOnBlankClick = (event: MouseEvent<HTMLElement>) => {
    if (event.target === event.currentTarget) close();
  };

  // ヘッダーの外のクリックと Escape キーで閉じる
  useDismiss(headerRef, openPanel !== null, close);

  // 開いている間、スマホは後ろのページを止める。スマホとPCの幅が切り替わったら閉じる
  useEffect(() => {
    if (openPanel === null) return;

    const desktop = window.matchMedia("(min-width: 761px)");
    if (!desktop.matches) document.documentElement.style.overflow = "hidden";
    desktop.addEventListener("change", close);

    return () => {
      document.documentElement.style.overflow = "";
      desktop.removeEventListener("change", close);
    };
  }, [openPanel, close]);

  // メニューの項目を押したとき。行き先がこのページにあれば、URLを変えずにそこへ移動する
  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    close();

    // 製品ページの PRODUCTS は、ページの先頭へ戻す
    if (id === "products") {
      if (!onProducts) return;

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

  // ロゴを押したとき。TOPページでは、ページを読み込み直す
  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    close();
    if (!onHome) return;

    event.preventDefault();
    window.location.assign(home);
  };

  // メニューの項目のリンク先
  const hrefOf = (id: string) => {
    if (id === "top") return home;
    if (id === "products") return products;

    return `${home}#${id}`;
  };

  // スマホの一覧の先頭に置くロゴ。一覧と一緒にスクロールする
  const panelLogo = (
    <Link
      className="mx-auto mt-[4.1vw] mb-[8.21vw] flex min-h-[44px] w-max flex-none items-center
        focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime!
        desktop:hidden"
      href={home}
      aria-label={gameSite.title}
      onClick={handleLogoClick}
    >
      <Image
        src="/eclipse/logo/white.png"
        alt=""
        width={2021}
        height={410}
        sizes="72vw"
        className="w-[71.79vw]"
      />
    </Link>
  );

  return (
    <header
      ref={headerRef}
      className="group pointer-events-none fixed top-0 right-0 left-0 z-[100] flex h-[72px] items-center gap-[2.05vw] px-[var(--gutter)] leading-[normal]
        desktop:h-[clamp(72px,calc(2.8vw+48px),96px)] desktop:gap-[.63vw] desktop:px-[1.56vw]"
      data-scrolled={scrolled}
      data-panel-open={openPanel !== null}
    >
      {/* 一覧の後ろに敷く黒 */}
      <span
        className="fixed inset-0 bg-black invisible opacity-0
          transition-[opacity,visibility] duration-200 motion-reduce:transition-none data-[open=true]:visible data-[open=true]:opacity-100
          desktop:left-auto desktop:w-[17.71vw] desktop:border-l desktop:border-lime"
        data-open={openPanel !== null}
        aria-hidden="true"
      />

      {/* PCのロゴ */}
      <Link
        className="pointer-events-auto z-[1] hidden
          transition-[translate,filter] duration-200 focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! motion-reduce:transition-none
          desktop:-ml-[.63vw] desktop:flex desktop:min-h-[44px] desktop:flex-none desktop:items-center desktop:px-[.63vw] desktop:py-[.31vw]
          desktop:group-data-[scrolled=true]:-translate-y-[.94vw]
          desktop:group-data-[scrolled=true]:[filter:drop-shadow(0_1px_2px_var(--color-black))_drop-shadow(0_0_6px_color-mix(in_srgb,var(--color-black)_30%,transparent))]"
        href={home}
        aria-label={gameSite.title}
        onClick={handleLogoClick}
      >
        {/* 白と黒のロゴ。黒はTOPページで、スクロール前だけ出す */}
        {(onHome ? ["white", "black"] : ["white"]).map((color) => (
          <Image
            key={color}
            src={`/eclipse/logo/${color}.png`}
            alt=""
            width={2021}
            height={410}
            sizes="10vw"
            className={`desktop:w-[9.38vw]
              ${color === "black" ? "desktop:group-data-[scrolled=true]:hidden" : onHome ? "hidden desktop:group-data-[scrolled=true]:block" : ""}`}
          />
        ))}
      </Link>

      {/* 言語の一覧を開閉するボタン */}
      <button
        className="group/language pointer-events-auto z-[1] -mt-[8px] -ml-[calc(var(--gutter)_-_15px)] flex min-h-[44px] items-center gap-[9px] text-[14px] font-bold tracking-[.08em] cursor-pointer text-white
          drop-shadow-[0_1px_3px_color-mix(in_srgb,var(--color-black)_60%,transparent)]
          transition-[color,translate] duration-200 hover:text-lime focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime!
          motion-reduce:transition-none aria-expanded:text-lime
          desktop:mt-0 desktop:ml-auto desktop:gap-[.47vw] desktop:px-[.63vw] desktop:text-[.94vw] desktop:group-data-[scrolled=true]:-translate-y-[.94vw]
          desktop:group-data-[scrolled=true]:[filter:drop-shadow(0_1px_2px_var(--color-black))_drop-shadow(0_0_6px_color-mix(in_srgb,var(--color-black)_30%,transparent))]"
        type="button"
        onClick={() => toggle("language")}
        aria-label={`${dict.common.language} ${localeMeta[locale].short}`}
        aria-expanded={languageOpen}
        aria-controls="language-menu"
      >
        <HiOutlineGlobeAlt
          className="h-[26px] w-[26px] flex-none desktop:h-[1.15vw] desktop:w-[1.15vw]"
          aria-hidden="true"
        />
        <span>{localeMeta[locale].short}</span>
        {/* PCだけに出す矢印 */}
        <MdOutlineKeyboardArrowDown
          className="hidden
            transition-[rotate] duration-100 ease-out motion-reduce:transition-none group-aria-expanded/language:rotate-180
            desktop:-ml-[.1vw] desktop:block desktop:h-[.94vw] desktop:w-[.94vw] desktop:flex-none"
          aria-hidden="true"
        />
      </button>

      {/* メニューを開閉するボタン */}
      <button
        className="group/menu pointer-events-auto z-[1] -mt-[8px] -mr-[calc(var(--gutter)_-_12px)] ml-auto flex min-h-[44px] min-w-[44px] items-center justify-end cursor-pointer
          text-white drop-shadow-[0_1px_3px_color-mix(in_srgb,var(--color-black)_60%,transparent)]
          transition-[color,translate] duration-200 hover:text-lime focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime!
          motion-reduce:transition-none aria-expanded:text-lime
          desktop:mt-0 desktop:mr-0 desktop:ml-0 desktop:group-data-[scrolled=true]:-translate-y-[.94vw]
          desktop:group-data-[scrolled=true]:[filter:drop-shadow(0_1px_2px_var(--color-black))_drop-shadow(0_0_6px_color-mix(in_srgb,var(--color-black)_30%,transparent))]"
        type="button"
        onClick={() => toggle("menu")}
        aria-label={menuOpen ? dict.common.closeMenu : dict.common.openMenu}
        aria-expanded={menuOpen}
        aria-controls="main-menu"
      >
        {/* 三本線と× */}
        <span className="relative h-[44px] w-[44px] desktop:h-[2.71vw] desktop:w-[2.71vw]">
          <HiBars3BottomRight
            className="absolute h-full w-full
              transition-[opacity,rotate] duration-200 ease-out motion-reduce:transition-none group-aria-expanded/menu:rotate-90 group-aria-expanded/menu:opacity-0"
            aria-hidden="true"
          />
          <HiXMark
            className="absolute h-full w-full -rotate-90 opacity-0
              transition-[opacity,rotate] duration-200 ease-out motion-reduce:transition-none group-aria-expanded/menu:rotate-0 group-aria-expanded/menu:opacity-100"
            aria-hidden="true"
          />
        </span>
      </button>

      {/* メニュー */}
      <nav
        id="main-menu"
        className="group/nav pointer-events-auto fixed inset-0 flex flex-col overflow-y-auto overscroll-contain px-[var(--gutter)] pt-[72px] pb-[10.26vw] invisible opacity-0
          transition-[opacity,visibility] duration-200 motion-reduce:transition-none data-[open=true]:visible data-[open=true]:opacity-100
          desktop:left-auto desktop:w-[17.71vw] desktop:px-[1.56vw] desktop:pt-[clamp(72px,calc(2.8vw+48px),96px)] desktop:pb-[2.08vw]"
        aria-label="メインナビゲーション"
        data-open={menuOpen}
        inert={!menuOpen}
        onClick={closeOnBlankClick}
      >
        {panelLogo}

        <ul className="mt-[1.54vw] mb-auto ml-auto desktop:mt-[.31vw] desktop:mr-[.63vw]">
          {navigationItems.map((item, index) => (
            // --i は現れる順番
            <li
              key={item.id}
              className="-translate-x-[3.08vw] opacity-0
                transition-[opacity,translate] delay-[calc(var(--i)_*_40ms)] duration-300 ease-[var(--speed)] group-data-[open=true]/nav:translate-x-0
                group-data-[open=true]/nav:opacity-100 motion-reduce:transition-none
                desktop:translate-x-[.63vw]"
              style={{ "--i": index } as CSSProperties}
            >
              {/* --cut は、ホバー時の背景の左上を斜めに落とす大きさ */}
              <Link
                className="group/item -ml-[4.1vw] flex min-h-[calc(44px_+_5.13vw)] items-center gap-[4.1vw] pl-[4.1vw] font-eclipse-menu text-[6.15vw] tracking-[.14em] text-white
                  bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-lime)_20%,transparent),transparent)] bg-[length:0%_100%]
                  [--cut:2.05vw]
                  [clip-path:polygon(calc(var(--cut)_+_8px)_-8px,calc(100%_+_8px)_-8px,calc(100%_+_8px)_calc(100%_+_8px),-8px_calc(100%_+_8px),-8px_calc(var(--cut)_+_8px))]
                  transition-[color] duration-200 hover:bg-[length:100%_100%] hover:text-lime focus-visible:bg-[length:100%_100%] focus-visible:outline-2!
                  focus-visible:outline-offset-4! focus-visible:outline-lime! motion-reduce:transition-none aria-[current=page]:text-lime
                  desktop:-ml-[.83vw] desktop:min-h-[calc(44px_+_1.04vw)] desktop:gap-[.83vw] desktop:pl-[.83vw] desktop:text-[1.25vw] desktop:[--cut:.42vw]"
                href={hrefOf(item.id)}
                aria-current={item.id === "products" && onProducts ? "page" : undefined}
                onClick={(event) => handleNavigate(event, item.id)}
              >
                {/* 四角い印 */}
                <span
                  className="relative h-[3.08vw] w-[3.08vw] flex-none border border-lime/60 after:absolute after:inset-[.77vw] after:bg-lime after:opacity-0
                    after:transition-opacity after:duration-200 group-hover/item:after:opacity-100 group-aria-[current=page]/item:after:opacity-100
                    desktop:h-[.63vw] desktop:w-[.63vw] desktop:after:inset-[.16vw]"
                  aria-hidden="true"
                />
                {item.label}

                {/* PRODUCTS だけに添える右矢印 */}
                {item.id === "products" && (
                  <MdOutlineKeyboardArrowRight
                    className="ml-auto h-[6.15vw] w-[6.15vw] flex-none
                      transition-[translate] duration-200 group-hover/item:translate-x-[1.03vw] group-focus-visible/item:translate-x-[1.03vw] motion-reduce:transition-none
                      desktop:h-[1.25vw] desktop:w-[1.25vw] desktop:group-hover/item:translate-x-[.21vw] desktop:group-focus-visible/item:translate-x-[.21vw]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* 言語の一覧 */}
      <nav
        id="language-menu"
        className="group/nav pointer-events-auto fixed inset-0 flex flex-col overflow-y-auto overscroll-contain px-[var(--gutter)] pt-[72px] pb-[10.26vw] invisible opacity-0
          transition-[opacity,visibility] duration-200 motion-reduce:transition-none data-[open=true]:visible data-[open=true]:opacity-100
          desktop:left-auto desktop:w-[17.71vw] desktop:px-[1.56vw] desktop:pt-[clamp(72px,calc(2.8vw+48px),96px)] desktop:pb-[2.08vw]"
        aria-label={dict.common.language}
        data-open={languageOpen}
        inert={!languageOpen}
        onClick={closeOnBlankClick}
      >
        {panelLogo}

        <ul className="mt-[1.54vw] ml-auto grid w-[67.6vw] grid-cols-2 gap-x-px desktop:mt-[calc(22px_-_.73vw)] desktop:w-full desktop:gap-y-px">
          {locales.map((target, index) => (
            // --i は現れる順番。同じ行の2つは同時に出す
            <li
              key={target}
              className="-translate-x-[3.08vw] opacity-0
                transition-[opacity,translate] delay-[calc(var(--i)_*_40ms)] duration-300 ease-[var(--speed)] group-data-[open=true]/nav:translate-x-0
                group-data-[open=true]/nav:opacity-100 motion-reduce:transition-none
                desktop:translate-x-[.63vw]"
              style={{ "--i": Math.floor(index / 2) } as CSSProperties}
            >
              <Link
                className="flex h-full min-h-[calc(44px_+_5.13vw)] items-center px-[12px] py-[8px] text-[4.1vw] tracking-[.04em] text-balance text-white
                  transition-[color,background-color] duration-200 hover:bg-lime-hover hover:text-black focus-visible:outline-2! focus-visible:outline-offset-4!
                  focus-visible:outline-lime! motion-reduce:transition-none aria-[current=page]:bg-lime aria-[current=page]:text-black
                  desktop:min-h-[3.13vw] desktop:px-[.42vw] desktop:py-[.42vw] desktop:text-[.83vw]"
                href={pathname.replace(/^\/[^/]+/, `/${target}`)}
                lang={target}
                prefetch={false}
                aria-current={target === locale ? "page" : undefined}
                onClick={close}
              >
                {localeMeta[target].label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
