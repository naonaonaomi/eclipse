// ゲームの世界観と主要な導線を最初に伝えるHEROセクション

import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { MdOutlineKeyboardArrowRight, MdOutlineMail } from "react-icons/md";
import { heroNewsCount, newsItems } from "@/lib/constants/eclipse-news";
import { gameSite, socialLinks } from "@/lib/constants/eclipse-site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Hero.module.css";

const socialIcons: Record<(typeof socialLinks)[number]["label"], IconType> = {
  X: FaXTwitter,
  YouTube: FaYoutube,
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  TikTok: FaTiktok,
  Email: MdOutlineMail,
};

// 対応プラットフォームのロゴ。fileの後ろに white.svg か black.svg を付けて画像を選ぶ
const platformLogos = [
  { file: "Nintendo_Switch2_", alt: "Nintendo Switch 2", width: 355,  height: 317, size: "h-[84%]" },
  { file: "PlayStation_5_",    alt: "PlayStation 5",     width: 991,  height: 216, size: "h-[58%]" },
  { file: "Xbox_",             alt: "Xbox Series X|S",   width: 1537, height: 472, size: "h-[58%]" },
  { file: "steam-",            alt: "Steam",             width: 255,  height: 77,  size: "h-[58%]" },
];

// 文字列を1文字ずつのspanに分ける。--i は表示を遅らせる順番で、offsetから通し番号にする
function revealChars(text: string, offset: number) {
  return Array.from(text).map((char, index) => (
    <span
      key={offset + index}
      className={styles["cha"]}
      style={{ "--i": offset + index } as CSSProperties}
    >
      {char}
    </span>
  ));
}

export default function Hero({ locale, dict }: {
  locale: Locale;
  dict: Dictionary;
}) {
  // Version表記は3つの区切りに分けて、先頭から順に1文字ずつ現れるようにする
  const versionLabel = "Version ";
  const numberStart = versionLabel.length;
  const spaceStart = numberStart + gameSite.version.length;
  const availableStart = spaceStart + 1;

  return (
    <section className={styles["hero"]} id="top">
      <div className={styles["scene"]} aria-hidden="true">
        {/* スマホは縦長の枠を埋めるため画面幅の約3倍に広がる。sizesをその表示幅に合わせて解像度を確保する */}
        <Image
          src="/eclipse/hero/hero.jpg"
          alt=""
          fill
          sizes="(min-width: 761px) 100vw, 306vw"
          quality={90}
          preload
          className={styles.sceneImage}
        />
      </div>

      {/* 公式SNS */}
      <nav
        className="hidden
          desktop:absolute desktop:top-[8vw] desktop:right-[2.4vw] desktop:flex desktop:flex-col desktop:items-center desktop:gap-[1vw] desktop:text-white"
        aria-labelledby="follow-us"
      >
        <span
          className="text-[.5vw] font-semibold tracking-[.2vw] [writing-mode:vertical-rl]"
          id="follow-us"
        >
          FOLLOW
        </span>
        <span className="h-[1.6vw] w-[1px] bg-white/50" aria-hidden="true"></span>
        <ul className="flex list-none flex-col items-center gap-[.2vw]">
          {socialLinks.map((item) => {
            const Icon = socialIcons[item.label];
            const external = item.href.startsWith("http");

            return (
              <li
                key={item.label}
                className="flex flex-col items-center"
              >
                {/* 外部SNSではないメール導線だけ、直前に区切りの横線を置く */}
                {!external && (
                  <span
                    className="my-[.4vw] h-[1px] w-[1.2vw] flex-none bg-white/50"
                    aria-hidden="true"
                  ></span>
                )}
                <a
                  className="flex h-[2vw] w-[2vw] items-center justify-center transition-colors duration-200 hover:text-lime-hover"
                  href={item.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  aria-label={item.label}
                >
                  <Icon className="h-[1.15vw] w-[1.15vw] flex-none" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ロゴ */}
      <h1 className={styles["main-logo"]}>
        <span className={styles["logo-label"]}>ECLIPSE GHOST AWAKENING</span>
        <span
          className={styles["logo-mark"]}
          aria-hidden="true"
        >
          E C L<span className={styles["star"]}></span>P S E
        </span>
        <span
          className={`${styles["subtitle"]} font-eclipse-serif`}
          aria-hidden="true"
        >
          G H O S T&nbsp; A W A K E N I N G
        </span>
      </h1>

      {/* 購入導線と対応プラットフォーム。PCは横並び、スマホは縦積み */}
      <div
        className="absolute top-[88.21vw] left-[6.15vw] flex w-[calc(100%_-_12.31vw)] flex-col items-center gap-[5.15vw]
          desktop:top-[calc(31vw_-_var(--shift))] desktop:left-[3.35vw] desktop:w-auto desktop:flex-row desktop:gap-[1.2vw]"
      >
        {/* 購入ボタン。光彩は親に置く。clip-path と同じ要素だと影まで切り取られる */}
        <div className="glow-lime flex flex-none">
          <Link
            className="relative flex h-[8.7vw] w-auto min-w-[58vw] shrink-0 items-center justify-center bg-lime px-[8vw] text-[3.1vw] font-bold tracking-[.8vw] text-black [clip-path:polygon(10%_0,100%_0,90%_100%,0_100%)]
              hover:bg-lime-hover desktop:h-[3vw] desktop:min-w-[16vw] desktop:px-[2.8vw] desktop:text-[1.1vw] desktop:tracking-[.23vw]"
            href={localePath(locale, "/eclipse/products")}
          >
            {dict.hero.buyNow}
            <MdOutlineKeyboardArrowRight
              className="absolute right-[7vw] h-[5.5vw] w-[5.5vw] desktop:right-[1.6vw] desktop:h-[1.8vw] desktop:w-[1.8vw]"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* 対応プラットフォーム。スマホは白、PCは黒のロゴを出す */}
        <div
          className="flex h-[7.4vw] w-full items-center justify-between px-[5.15vw]
            desktop:h-[2.4vw] desktop:w-auto desktop:shrink-0 desktop:justify-normal desktop:gap-[1.6vw] desktop:px-0"
        >
          {platformLogos.map((logo) => (
            <Fragment key={logo.alt}>
              <Image
                src={`/eclipse/platform-logos/${logo.file}white.svg`}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className={`${logo.size} w-auto desktop:hidden`}
              />
              <Image
                src={`/eclipse/platform-logos/${logo.file}black.svg`}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className={`hidden ${logo.size} w-auto desktop:block`}
              />
            </Fragment>
          ))}
        </div>
      </div>

      {/* アップデート情報をまとめたパネル */}
      <div className={styles["panel"]}>
        {/* 背景の影 */}
        <div className={styles["purple-wedge"]} aria-hidden="true"></div>
        <div className={styles["panel-shadow"]} aria-hidden="true"></div>
        <div className={styles["update-backdrop"]} aria-hidden="true"></div>

        {/* 最新のアップデート情報 */}
        <section className={styles["update"]} aria-labelledby="version">
          <p className="m-0 mt-[1.54vw] text-[2.82vw] tracking-[.23em] text-lime desktop:mt-0 desktop:text-[.68vw]">
            LATEST UPDATE
          </p>
          {/* 読み込み時に1文字ずつ現れる。読み上げ用に分割前の文字列も置く */}
          <h2 id="version">
            <span className="sr-only">
              Version {gameSite.version} {dict.hero.available}
            </span>
            <span aria-hidden="true">
              {revealChars(versionLabel, 0)}
              <strong>{revealChars(gameSite.version, numberStart)}</strong>
              {revealChars(" ", spaceStart)}
              <span className={styles["available"]}>
                {revealChars(dict.hero.available, availableStart)}
              </span>
            </span>
          </h2>
          <p className={`${styles["update-copy"]} font-eclipse-serif`}>{dict.hero.updateCopy}</p>
        </section>
      </div>

      {/* 最新のニュース */}
      <section
        className="absolute top-[231.54vw] right-[6.15vw] left-[6.15vw] pt-[5.13vw] text-white
          desktop:top-[calc(43.25vw_-_var(--shift))] desktop:right-[2.5vw] desktop:left-[67.55vw] desktop:min-h-[8.95vw] desktop:border-l desktop:border-l-white/50 desktop:pt-0 desktop:pl-[1.5vw]"
        aria-labelledby="news-title"
      >
        <div className="flex items-center gap-[3.59vw] desktop:gap-[1.1vw]">
          <h2
            className="m-0 text-[3.33vw] font-normal tracking-[1.03vw] desktop:text-[.9vw] desktop:tracking-[.21vw]"
            id="news-title"
          >
            NEWS
          </h2>
          <Link
            className="ml-auto inline-flex items-center gap-[2.56vw] text-[2.82vw] tracking-[.77vw] desktop:gap-[.5vw] desktop:text-[.85vw] desktop:tracking-[.16vw]"
            href={localePath(locale, "/eclipse/news")}
          >
            MORE
            <MdOutlineKeyboardArrowRight
              className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.4vw] desktop:w-[1.4vw]"
              aria-hidden="true"
            />
          </Link>
        </div>
        <ul className="mt-[2.56vw] list-none border-t border-t-white/50 pt-[2.05vw] desktop:mt-[.4vw] desktop:pt-[.7vw]">
          {newsItems.slice(0, heroNewsCount).map((item) => (
            <li
              key={item.slug}
              className="-ml-[1.03vw] mb-[1.27vw] desktop:mb-[.4vw] desktop:ml-[.3vw]"
            >
              <Link
                className="flex items-center gap-[3.08vw] px-[1.03vw] py-[1.03vw] text-[2.56vw] tracking-[0] whitespace-normal
                  transition-[background-color,filter] duration-200 hover:bg-lime-hover/15 desktop:gap-[2vw] desktop:px-[.3vw] desktop:py-[.2vw] desktop:text-[.73vw] desktop:tracking-[.02vw] desktop:whitespace-nowrap"
                href={localePath(locale, `/eclipse/news/${item.slug}`)}
              >
                <time
                  className="flex-none tracking-[0]"
                  dateTime={item.dateTime}
                >
                  {item.dateTime.replaceAll("-", ".")}
                </time>
                <span>{dict.news.items[item.slug].title}</span>
                {item.isNew && (
                  <b className="bg-lime px-[1.03vw] py-[.51vw] text-[2.05vw] font-medium text-black desktop:-ml-[1.2vw] desktop:px-[.45vw] desktop:py-[.2vw] desktop:text-[.6vw]">
                    {dict.news.newLabel}
                  </b>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* キービジュアルのスライドカウント */}
      <div className={styles["slide-count"]} aria-label="キービジュアル 1 / 3">
        01<span></span>03
      </div>

      {/* コーナーマーク */}
      <div className={styles["corner-mark"]} aria-hidden="true">
        <i></i>
        <small>
          ECLIPSE:<br />
          GHOST AWAKENING
        </small>
      </div>
    </section>
  );
}
