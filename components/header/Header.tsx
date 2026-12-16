// ロゴ、言語選択、メニューを置く固定ヘッダー

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type MouseEvent } from "react";
import { HiBars3BottomRight, HiOutlineGlobeAlt, HiXMark } from "react-icons/hi2";
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowRight } from "react-icons/md";
import { newsCategoryQuery, type NewsCategory } from "@/lib/constants/news";
import { gameSite, homePath, navigationItems, newsPath, productsPath } from "@/lib/constants/site";
import useDismiss from "@/lib/hooks/useDismiss";
import { localePath, locales, localeMeta, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { lockPageScroll, pageScrollTop, scrollToTop, unlockPageScroll } from "@/lib/utils/scroll";

// 開閉する一覧の種類
type Panel = "language" | "menu";

// メニューの上に出す、ニュースの近道のカテゴリ
const newsShortcuts = ["UPDATE", "DLC"] as const satisfies readonly NewsCategory[];

// スクロール位置の変化を購読する
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });

  return () => window.removeEventListener("scroll", onChange);
}

export default function Header({ locale, dict, newsCategoryNames }: {
  locale: Locale;
  dict: Pick<Dictionary, "common">;
  newsCategoryNames: Record<NewsCategory, string>; // ニュースのカテゴリの名前
}) {
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname(); // 今のパス

  // TOPページと製品ページのパス。今そのページにいるかも持っておく
  const home = localePath(locale, homePath);
  const products = localePath(locale, productsPath);
  const onHome = pathname === home;
  const onProducts = pathname === products;

  // 開いている一覧。メニューと言語の一覧は、どちらか片方だけを開く
  const [openPanel, setOpenPanel] = useState<Panel | null>(null);
  const languageOpen = openPanel === "language";
  const menuOpen = openPanel === "menu";

  // ページを少しでもスクロールしたか
  const scrolled = useSyncExternalStore(subscribeScroll, () => pageScrollTop() > 0, () => false);

  // 一覧を開閉する
  const toggle = (panel: Panel) => setOpenPanel((current) => (current === panel ? null : panel));
  const close = useCallback(() => setOpenPanel(null), []);

  // 一覧の、項目のない所を押したら閉じる
  const closeOnBlankClick = (event: MouseEvent<HTMLElement>) => {
    if (!(event.target as Element).closest("a")) close();
  };

  // ヘッダーの外のクリックと Escape キーで閉じる
  useDismiss(headerRef, openPanel !== null, close);

  // 開いている間、スマホは後ろのページを止める。スマホとPCの幅が切り替わったら閉じる
  useEffect(() => {
    if (openPanel === null) return;

    const desktop = window.matchMedia("(min-width: 761px)");
    if (!desktop.matches) lockPageScroll();
    desktop.addEventListener("change", close);

    return () => {
      unlockPageScroll();
      desktop.removeEventListener("change", close);
    };
  }, [openPanel, close]);

  // 別のページから # 付きのURLで着いたら、移動を終えたあとにURLの # を消す
  useEffect(() => {
    if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search);
  }, [pathname]);

  // メニューの項目を押したとき。行き先がこのページにあれば、URLを変えずにそこへ移動する
  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    close();
    unlockPageScroll();

    // 製品ページの PRODUCTS は、ページの先頭へ戻す
    if (id === "products") {
      if (!onProducts) return;

      event.preventDefault();
      scrollToTop();
      return;
    }

    // NEWS は、いつもTOPページのNEWSへ進む
    if (id === "news" && !onHome) return;

    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    if (id === "top") scrollToTop();
    else target.scrollIntoView();
  };

  // ニュースの近道を押したとき
  const handleShortcut = () => {
    close();
    unlockPageScroll();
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

  return (
    <header
      ref={headerRef}
      className="group pointer-events-none fixed inset-x-0 top-0 z-[100] flex h-[var(--header-height)] items-center gap-[2.05vw] px-[var(--gutter)] leading-[normal]
        desktop:gap-[.63vw] desktop:px-[1.56vw]"
      data-scrolled={scrolled}
      data-panel-open={openPanel !== null}
    >
      {/* 一覧の後ろに敷く黒 */}
      <span
        className="fixed inset-0 bg-black invisible opacity-0
          transition-[opacity,visibility] duration-200 motion-reduce:transition-none data-[open=true]:visible data-[open=true]:opacity-100
          desktop:left-auto desktop:w-[var(--header-panel)] desktop:border-l desktop:border-lime desktop:bg-black/80"
        data-open={openPanel !== null}
        aria-hidden="true"
      />

      {/* PCのロゴ */}
      <Link
        className="pointer-events-auto z-[1] hidden
          transition-[filter] duration-200 focus-visible:outline-lime! motion-reduce:transition-none
          desktop:-ml-[.63vw] desktop:flex desktop:min-h-[44px] desktop:flex-none desktop:items-center desktop:px-[.63vw] desktop:py-[.31vw]
          desktop:group-data-[scrolled=true]:[filter:drop-shadow(0_1px_2px_var(--color-black))_drop-shadow(0_0_6px_color-mix(in_srgb,var(--color-black)_30%,transparent))]"
        href={home}
        aria-label={gameSite.title}
        onClick={handleLogoClick}
      >
        {/* 白と黒のロゴ。黒はTOPページで、スクロール前だけ出す */}
        {(onHome ? ["white", "black"] : ["white"]).map((color) => (
          <Image
            key={color}
            src={`/logo/${color}.png`}
            alt=""
            width={2021}
            height={410}
            sizes="(min-width: 1366px) 10vw, 128px"
            className={`desktop:w-[var(--header-logo)]
              ${color === "black" ? "desktop:group-data-[scrolled=true]:hidden" : onHome ? "hidden desktop:group-data-[scrolled=true]:block" : ""}`}
          />
        ))}
      </Link>

      {/* 言語の一覧を開閉するボタン */}
      <button
        className="group/language pointer-events-auto z-[1] -mt-[2.05vw] -ml-[calc(var(--gutter)_-_3.85vw)] flex min-h-[44px] items-center gap-[2.31vw] text-[3.59vw] font-bold tracking-[.08em] cursor-pointer text-white
          drop-shadow-[0_1px_3px_color-mix(in_srgb,var(--color-black)_60%,transparent)]
          transition-[color] duration-200 hover:text-lime focus-visible:outline-lime!
          motion-reduce:transition-none aria-expanded:text-lime
          desktop:mt-0 desktop:ml-auto desktop:gap-[.47vw] desktop:px-[.63vw] desktop:text-[max(13px,.94vw)]
          desktop:group-data-[scrolled=true]:[filter:drop-shadow(0_1px_2px_var(--color-black))_drop-shadow(0_0_6px_color-mix(in_srgb,var(--color-black)_30%,transparent))]"
        type="button"
        onClick={() => toggle("language")}
        aria-label={`${dict.common.language} ${localeMeta[locale].short}`}
        aria-expanded={languageOpen}
        aria-controls="language-menu"
      >
        <HiOutlineGlobeAlt
          className="h-[6.67vw] w-[6.67vw] flex-none desktop:h-[max(16px,1.15vw)] desktop:w-[max(16px,1.15vw)]"
          aria-hidden="true"
        />
        <span>{localeMeta[locale].short}</span>
        {/* PCだけに出す矢印 */}
        <MdOutlineKeyboardArrowDown
          className="hidden
            transition-[rotate] duration-100 ease-out motion-reduce:transition-none group-aria-expanded/language:rotate-180
            desktop:-ml-[.1vw] desktop:block desktop:h-[max(13px,.94vw)] desktop:w-[max(13px,.94vw)] desktop:flex-none"
          aria-hidden="true"
        />
      </button>

      {/* メニューを開閉するボタン */}
      <button
        className="group/menu pointer-events-auto z-[1] -mt-[2.05vw] -mr-[calc(var(--gutter)_-_3.08vw)] ml-auto flex min-h-[44px] min-w-[44px] items-center justify-end cursor-pointer
          text-white drop-shadow-[0_1px_3px_color-mix(in_srgb,var(--color-black)_60%,transparent)]
          transition-[color] duration-200 hover:text-lime focus-visible:outline-lime!
          motion-reduce:transition-none aria-expanded:text-lime
          desktop:mt-0 desktop:mr-0 desktop:ml-0
          desktop:group-data-[scrolled=true]:[filter:drop-shadow(0_1px_2px_var(--color-black))_drop-shadow(0_0_6px_color-mix(in_srgb,var(--color-black)_30%,transparent))]"
        type="button"
        onClick={() => toggle("menu")}
        aria-label={menuOpen ? dict.common.closeMenu : dict.common.openMenu}
        aria-expanded={menuOpen}
        aria-controls="main-menu"
      >
        {/* 三本線と× */}
        <span className="relative h-[11.28vw] w-[11.28vw] desktop:h-[max(32px,2.71vw)] desktop:w-[max(32px,2.71vw)]">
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

      {/* スマホで一覧を開いている間、上に出すロゴ。2つの一覧で共有する */}
      <Link
        className="pointer-events-auto fixed top-[calc(var(--header-height)_+_4.1vw)] left-1/2 z-[1] flex min-h-[44px] w-max -translate-x-1/2 items-center invisible opacity-0
          transition-[opacity,visibility] duration-200 focus-visible:outline-lime! motion-reduce:transition-none
          data-[open=true]:visible data-[open=true]:opacity-100
          desktop:hidden"
        href={home}
        aria-label={gameSite.title}
        data-open={openPanel !== null}
        onClick={handleLogoClick}
      >
        <Image
          src="/logo/white.png"
          alt=""
          width={2021}
          height={410}
          sizes="72vw"
          className="w-[71.79vw]"
        />
      </Link>

      {/* メニュー */}
      <nav
        id="main-menu"
        className="group/nav pointer-events-auto fixed inset-0 flex flex-col pt-[calc(var(--header-height)_+_26.87vw)] invisible opacity-0
          transition-[opacity,visibility] duration-200 motion-reduce:transition-none data-[open=true]:visible data-[open=true]:opacity-100
          desktop:left-auto desktop:w-[var(--header-panel)] desktop:pt-[var(--header-height)]"
        aria-label={dict.common.mainNavigation}
        data-open={menuOpen}
        inert={!menuOpen}
        onClick={closeOnBlankClick}
      >
        {/* スクロールする範囲 */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-[var(--gutter)] pb-[10.26vw] desktop:px-[1.56vw] desktop:pb-[2.08vw]">
          <ul className="mx-auto mt-[1.54vw] grid gap-px desktop:mt-[calc(var(--header-unit)_*_.31)]">
            {navigationItems.map((item, index) => (
              // --i は現れる順番
              <li
                key={item.id}
                className="translate-x-[3.08vw] opacity-0
                  transition-[opacity,translate] delay-[calc(var(--i)_*_40ms)] duration-300 ease-[var(--speed)] group-data-[open=true]/nav:translate-x-0
                  group-data-[open=true]/nav:opacity-100 motion-reduce:transition-none
                  desktop:translate-x-[calc(var(--header-unit)_*_.63)]"
                style={{ "--i": index } as CSSProperties}
              >
                {/* --cut は、ホバー時の背景の左上を斜めに落とす大きさ */}
                <Link
                  className="group/item flex min-h-[max(44px,12.31vw)] items-center gap-[4.1vw] bg-white/5 px-[4.1vw] font-eclipse-menu text-[5.13vw] tracking-[.14em] text-white
                    bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-lime)_20%,transparent),transparent)] bg-[length:0%_100%]
                    [--cut:2.05vw]
                    [clip-path:polygon(calc(var(--cut)_+_8px)_-8px,calc(100%_+_8px)_-8px,calc(100%_+_8px)_calc(100%_+_8px),-8px_calc(100%_+_8px),-8px_calc(var(--cut)_+_8px))]
                    transition-[color] duration-200 hover:bg-[length:100%_100%] hover:text-lime focus-visible:bg-[length:100%_100%] focus-visible:outline-lime!
                    motion-reduce:transition-none aria-[current=page]:text-lime
                    desktop:-ml-[calc(var(--header-unit)_*_.83)] desktop:bg-transparent desktop:pr-0 desktop:min-h-[calc(44px_+_var(--header-unit)_*_1.04)] desktop:gap-[calc(var(--header-unit)_*_.83)] desktop:pl-[calc(var(--header-unit)_*_.83)]
                    desktop:text-[length:calc(var(--header-unit)_*_1.25)] desktop:[--cut:calc(var(--header-unit)_*_.42)]"
                  href={hrefOf(item.id)}
                  aria-current={item.id === "products" && onProducts ? "page" : undefined}
                  onClick={(event) => handleNavigate(event, item.id)}
                >
                  {/* 四角い印 */}
                  <span
                    className="relative h-[3.08vw] w-[3.08vw] flex-none border border-lime/60 after:absolute after:inset-[.77vw] after:bg-lime after:opacity-0
                      after:transition-opacity after:duration-200 group-hover/item:after:opacity-100 group-aria-[current=page]/item:after:opacity-100
                      desktop:h-[calc(var(--header-unit)_*_.63)] desktop:w-[calc(var(--header-unit)_*_.63)] desktop:after:inset-[calc(var(--header-unit)_*_.16)]"
                    aria-hidden="true"
                  />
                  {item.label}

                  {/* PRODUCTS だけに添える右矢印 */}
                  {item.id === "products" && (
                    <MdOutlineKeyboardArrowRight
                      className="ml-auto h-[5.13vw] w-[5.13vw] flex-none
                        transition-[translate] duration-200 group-hover/item:translate-x-[1.03vw] group-focus-visible/item:translate-x-[1.03vw] motion-reduce:transition-none
                        desktop:h-[calc(var(--header-unit)_*_1.25)] desktop:w-[calc(var(--header-unit)_*_1.25)] desktop:group-hover/item:translate-x-[calc(var(--header-unit)_*_.21)]
                        desktop:group-focus-visible/item:translate-x-[calc(var(--header-unit)_*_.21)]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* ニュースの近道。--i は現れる順番 */}
          <div
            className="mx-auto mt-[9.23vw] grid w-[63.08vw] gap-[3.59vw] translate-x-[3.08vw] opacity-0
              transition-[opacity,translate] delay-[calc(var(--i)_*_40ms)] duration-300 ease-[var(--speed)] group-data-[open=true]/nav:translate-x-0
              group-data-[open=true]/nav:opacity-100 motion-reduce:transition-none
              desktop:mt-[calc(var(--header-unit)_*_2.08)] desktop:w-full desktop:gap-[calc(var(--header-unit)_*_.83)] desktop:translate-x-[calc(var(--header-unit)_*_.63)]"
            style={{ "--i": navigationItems.length } as CSSProperties}
          >
            {newsShortcuts.map((category) => (
              // --cut は左上と右下の角を落とす大きさ、--tile-edge は枠線の色。背景は角の斜めの線と、横の走査線
              <Link
                key={category}
                className="flex min-h-[max(44px,12.31vw)] items-center justify-center gap-[3.08vw] border border-[var(--tile-edge)] bg-origin-border px-[4.1vw] text-white
                  [--cut:2.56vw] [--tile-edge:color-mix(in_srgb,var(--color-white)_25%,transparent)]
                  bg-[linear-gradient(135deg,transparent_calc(var(--cut)_*_.707),var(--tile-edge)_0,var(--tile-edge)_calc(var(--cut)_*_.707_+_1px),transparent_0),linear-gradient(315deg,transparent_calc(var(--cut)_*_.707),var(--tile-edge)_0,var(--tile-edge)_calc(var(--cut)_*_.707_+_1px),transparent_0),repeating-linear-gradient(color-mix(in_srgb,var(--color-white)_7%,transparent)_0_1px,transparent_1px_4px)]
                  [clip-path:polygon(calc(var(--cut)_+_8px)_-8px,calc(100%_+_8px)_-8px,calc(100%_+_8px)_calc(100%_-_var(--cut)_-_8px),calc(100%_-_var(--cut)_-_8px)_calc(100%_+_8px),-8px_calc(100%_+_8px),-8px_calc(var(--cut)_+_8px))]
                  transition-[background-color,--tile-edge] duration-200 hover:bg-lime/10 hover:[--tile-edge:var(--color-lime)] focus-visible:outline-lime!
                  motion-reduce:transition-none
                  desktop:min-h-[calc(44px_+_var(--header-unit)_*_1.04)] desktop:gap-[calc(var(--header-unit)_*_.63)] desktop:px-[calc(var(--header-unit)_*_.63)]
                  desktop:[--cut:calc(var(--header-unit)_*_.63)]"
                href={localePath(locale, newsPath) + newsCategoryQuery(category)}
                onClick={handleShortcut}
              >
                {/* 行き先のページの名前 */}
                <span
                  className="font-eclipse-menu text-[2.05vw] tracking-[.14em] desktop:text-[length:calc(var(--header-unit)_*_.47)]"
                  aria-hidden="true"
                >
                  NEWS
                </span>

                {/* カテゴリの名前 */}
                <span className="text-[3.59vw] leading-[1.3] font-bold text-lime desktop:text-[length:calc(var(--header-unit)_*_.89)]">{newsCategoryNames[category]}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* 言語の一覧 */}
      <nav
        id="language-menu"
        className="group/nav pointer-events-auto fixed inset-0 flex flex-col pt-[calc(var(--header-height)_+_26.87vw)] invisible opacity-0
          transition-[opacity,visibility] duration-200 motion-reduce:transition-none data-[open=true]:visible data-[open=true]:opacity-100
          desktop:left-auto desktop:w-[var(--header-panel)] desktop:pt-[var(--header-height)]"
        aria-label={dict.common.language}
        data-open={languageOpen}
        inert={!languageOpen}
        onClick={closeOnBlankClick}
      >
        {/* スクロールする範囲 */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-[var(--gutter)] pb-[10.26vw] desktop:px-[1.56vw] desktop:pb-[2.08vw]">
          <ul className="mx-auto mt-[1.54vw] grid w-[67.6vw] grid-cols-2 gap-px desktop:mt-[calc(var(--header-unit)_*_.42)] desktop:w-full">
            {locales.map((target, index) => (
              // --i は現れる順番。同じ行の2つは同時に出す
              <li
                key={target}
                className="translate-x-[3.08vw] opacity-0
                  transition-[opacity,translate] delay-[calc(var(--i)_*_40ms)] duration-300 ease-[var(--speed)] group-data-[open=true]/nav:translate-x-0
                  group-data-[open=true]/nav:opacity-100 motion-reduce:transition-none
                  desktop:translate-x-[calc(var(--header-unit)_*_.63)]"
                style={{ "--i": Math.floor(index / 2) } as CSSProperties}
              >
                <Link
                  className="flex h-full min-h-[max(44px,12.31vw)] items-center bg-white/5 px-[3.08vw] py-[2.05vw] text-[4.1vw] tracking-[.04em] text-balance text-white
                    transition-[color,background-color] duration-200 hover:bg-lime-hover hover:text-black focus-visible:outline-lime!
                    motion-reduce:transition-none aria-[current=page]:bg-lime aria-[current=page]:text-black
                    desktop:min-h-[calc(var(--header-unit)_*_3.13)] desktop:bg-transparent desktop:p-[calc(var(--header-unit)_*_.42)] desktop:text-[length:calc(var(--header-unit)_*_.83)]"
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
        </div>
      </nav>
    </header>
  );
}
