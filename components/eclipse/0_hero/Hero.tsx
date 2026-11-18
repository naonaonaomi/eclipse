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
        <span className={`h-[1.6vw] w-[1px] bg-white/50 ${styles["sns-line"]}`} aria-hidden="true"></span>
        <ul className="flex list-none flex-col items-center gap-[.2vw]">
          {socialLinks.map((item, index) => {
            const Icon = socialIcons[item.label];
            const external = item.href.startsWith("http");

            return (
              <li
                key={item.label}
                className={`flex flex-col items-center ${styles["sns-item"]}`}
                style={{ "--i": index } as CSSProperties}
              >
                {/* メール導線の前の区切り線 */}
                {!external && (
                  <span
                    className="my-[.4vw] h-[1px] w-[1.2vw] flex-none bg-white/50"
                    aria-hidden="true"
                  ></span>
                )}
                <a
                  className="flex h-[2vw] w-[2vw] items-center justify-center transition-colors duration-200 hover:text-lime"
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
      <h1 className={`${styles["main-logo"]} ${styles["fade-in"]}`}>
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

      {/* 購入導線と対応プラットフォーム */}
      <div
        className={`absolute top-[98.46vw] left-[6.15vw] flex w-[calc(100%_-_12.31vw)] flex-col items-center gap-[5.15vw] ${styles["fade-in"]}
          desktop:top-[calc(36vw_-_var(--shift))] desktop:left-[3.35vw] desktop:w-auto desktop:flex-row desktop:gap-[1.2vw]`}
      >
        {/* 購入ボタン。光彩は親に置く。clip-path と同じ要素だと影まで切り取られる */}
        <div className={`glow-lime flex flex-none ${styles["buy"]}`}>
          <Link
            className={`relative flex h-[8.7vw] w-auto min-w-[58vw] shrink-0 items-center justify-center bg-lime px-[8vw] text-[3.1vw] font-bold tracking-[.8vw] text-black [clip-path:polygon(10%_0,100%_0,90%_100%,0_100%)] ${styles["buy-link"]}
              desktop:h-[3vw] desktop:min-w-[16vw] desktop:px-[2.8vw] desktop:text-[1.1vw] desktop:tracking-[.23vw]`}
            href={localePath(locale, "/eclipse/products")}
          >
            {dict.hero.buyNow}
            <MdOutlineKeyboardArrowRight
              className="absolute right-[7vw] h-[5.5vw] w-[5.5vw] desktop:right-[1.6vw] desktop:h-[1.8vw] desktop:w-[1.8vw]"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* 対応プラットフォーム */}
        <div
          className="flex h-[7.4vw] w-full items-center justify-between px-[5.15vw]
            desktop:h-[2.4vw] desktop:w-auto desktop:shrink-0 desktop:justify-normal desktop:gap-[1.6vw] desktop:px-0"
        >
          {platformLogos.map((logo, index) => (
            <Fragment key={logo.alt}>
              <Image
                src={`/eclipse/platform-logos/${logo.file}white.svg`}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className={`${logo.size} w-auto desktop:hidden ${styles["platform-logo"]}`}
                style={{ "--i": index } as CSSProperties}
              />
              <Image
                src={`/eclipse/platform-logos/${logo.file}black.svg`}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className={`hidden ${logo.size} w-auto desktop:block ${styles["platform-logo"]}`}
                style={{ "--i": index } as CSSProperties}
              />
            </Fragment>
          ))}
        </div>
      </div>

      {/* アップデート情報のパネル */}
      <div className={styles["panel"]}>
        {/* 背景の影 */}
        <div className={styles["purple-wedge"]} aria-hidden="true"></div>
        <div className={styles["panel-shadow"]} aria-hidden="true"></div>
        <div className={styles["update-backdrop"]} aria-hidden="true"></div>

        {/* 最新のアップデート情報 */}
        <section className={styles["update"]} aria-labelledby="version">
          <p className={`m-0 mt-[1.54vw] text-[2.82vw] tracking-[.23em] text-lime desktop:mt-0 desktop:text-[.68vw] ${styles["update-label"]}`}>
            LATEST UPDATE
          </p>
          {/* バージョン表記。読み上げ用に、分割前の文字列も置く */}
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

          {/* 画像の仮置きの白枠 */}
          <div
            className={`-ml-[2.82vw] mt-[1.5vw] h-[17.5vw] w-[calc(100%_+_5.6vw)] border border-white bg-white/15 ${styles["frame"]}
              desktop:absolute desktop:top-[.7vw] desktop:left-[calc(100%_+_2.6vw)] desktop:mt-0 desktop:ml-0 desktop:h-[3.6vw] desktop:w-[18vw]`}
            aria-hidden="true"
          ></div>
        </section>
      </div>

      {/* 画像の仮置きの白枠 */}
      <div
        className={`absolute right-[6.15vw] bottom-[20.51vw] left-[6.15vw] h-[28.19vw] border border-white bg-white/15 ${styles["frame"]}
          desktop:right-[2.5vw] desktop:bottom-[3.5vw] desktop:left-auto desktop:h-[9vw] desktop:w-[28vw]`}
        style={{ "--i": 1 } as CSSProperties}
        aria-hidden="true"
      ></div>

      {/* コーナーマーク */}
      <div className={styles["corner-mark"]} aria-hidden="true"></div>
    </section>
  );
}
