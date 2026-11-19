// ゲームの世界観と主要な導線を最初に伝えるHEROセクション

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { MdOutlineKeyboardArrowRight, MdOutlineMail } from "react-icons/md";
import Floppy from "@/components/eclipse/common/Floppy";
import type { NewsItem } from "@/lib/constants/eclipse-news";
import { gameSite, socialLinks } from "@/lib/constants/eclipse-site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Hero.module.css";
import HeroNews from "./HeroNews";

// 公式SNSの名前ごとのアイコン
const socialIcons: Record<(typeof socialLinks)[number]["label"], IconType> = {
  X: FaXTwitter,
  YouTube: FaYoutube,
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  TikTok: FaTiktok,
  Email: MdOutlineMail,
};

// 対応プラットフォームのロゴ。fileの後ろに色と .svg を付けて画像を選ぶ
const platformLogos = [
  { file: "Nintendo_Switch2_", alt: "Nintendo Switch 2", width: 355,  height: 317, size: "h-[84%]" },
  { file: "PlayStation_5_",    alt: "PlayStation 5",     width: 991,  height: 216, size: "h-[58%]" },
  { file: "Xbox_",             alt: "Xbox Series X|S",   width: 1537, height: 472, size: "h-[58%]" },
  { file: "steam-",            alt: "Steam",             width: 255,  height: 77,  size: "h-[58%]" },
];

// ロゴの色ごとの出し分け。スマホは暗い背景に白、PCは明るい背景に黒を出す
const logoColors = [
  { color: "white", show: "desktop:hidden" },
  { color: "black", show: "hidden desktop:block" },
];

// Version表記の先頭の文字
const versionLabel = "Version ";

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

export default function Hero({ locale, dict, newsItems }: {
  locale: Locale;
  dict: Dictionary;
  newsItems: readonly NewsItem[]; // 公開日を付けた記事の一覧
}) {
  // Version表記は区切りごとに分けて、先頭から順に1文字ずつ現れるようにする。区切りごとの通し番号のはじまり
  const numberStart = versionLabel.length;
  const spaceStart = numberStart + gameSite.version.length;
  const availableStart = spaceStart + 1;

  return (
    <section className={styles["hero"]} id="top">
      {/* 背景のキービジュアル */}
      <div className={styles["scene"]} aria-hidden="true">
        {/* スマホは縦長の枠を埋めるため画面幅の約3倍に広がる。sizesをその表示幅に合わせて解像度を確保する */}
        <Image
          src="/eclipse/hero/hero.png"
          alt=""
          fill
          sizes="(min-width: 761px) 100vw, 306vw"
          quality={90}
          preload
          className={styles["sceneImage"]}
        />
      </div>

      {/* 公式SNS */}
      <nav
        className={`absolute right-[6.15vw] bottom-[5.13vw] left-[6.15vw] flex flex-col items-center gap-[2.05vw] text-white ${styles["sns"]}
          desktop:top-[8vw] desktop:right-[2.4vw] desktop:bottom-auto desktop:left-auto desktop:gap-[1vw]`}
        aria-labelledby="follow-us"
      >
        <span
          className="text-[2.56vw] font-semibold tracking-[1.03vw] desktop:text-[.5vw] desktop:tracking-[.2vw] desktop:[writing-mode:vertical-rl]"
          id="follow-us"
        >
          FOLLOW US
        </span>
        <span className="hidden desktop:block desktop:h-[1.6vw] desktop:w-[1px] desktop:bg-white/50" aria-hidden="true" />
        <ul className="flex list-none items-center desktop:flex-col desktop:gap-[.2vw]">
          {socialLinks.map((item) => {
            const Icon = socialIcons[item.label];
            const external = item.href.startsWith("http");

            return (
              <li key={item.label} className="flex items-center desktop:flex-col">
                {/* メール導線の前の区切り線 */}
                {!external && (
                  <span
                    className="mx-[2.05vw] h-[4.1vw] w-[1px] flex-none bg-white/50 desktop:mx-0 desktop:my-[.4vw] desktop:h-[1px] desktop:w-[1.2vw]"
                    aria-hidden="true"
                  />
                )}
                <a
                  className="flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] items-center justify-center transition-colors duration-200 hover:text-lime desktop:h-[2vw] desktop:min-h-0 desktop:w-[2vw] desktop:min-w-0"
                  href={item.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  aria-label={item.label}
                >
                  <Icon className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.15vw] desktop:w-[1.15vw]" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ロゴ */}
      <h1 className={`${styles["main-logo"]} ${styles["fade-in"]}`}>
        <span className={styles["logo-label"]}>ECLIPSE GHOST AWAKENING</span>
        <span className={styles["logo-mark"]} aria-hidden="true">
          E C L<span className={styles["star"]} />P S E
        </span>
        <span className={`${styles["subtitle"]} font-eclipse-serif`} aria-hidden="true">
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
            className={`relative flex h-[8.7vw] min-w-[58vw] shrink-0 items-center justify-center bg-lime px-[8vw] text-[3.1vw] font-bold tracking-[.8vw] text-black [clip-path:polygon(10%_0,100%_0,90%_100%,0_100%)] ${styles["buy-link"]}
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
          {platformLogos.flatMap((logo, index) => logoColors.map(({ color, show }) => (
            <Image
              key={logo.alt + color}
              src={`/eclipse/platform-logos/${logo.file}${color}.svg`}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className={`${show} ${logo.size} w-auto ${styles["platform-logo"]}`}
              style={{ "--i": index } as CSSProperties}
            />
          )))}
        </div>
      </div>

      {/* アップデート情報のパネル */}
      <div className={styles["panel"]}>
        {/* 背景の影 */}
        <div className={styles["purple-wedge"]} aria-hidden="true" />
        <div className={styles["panel-shadow"]} aria-hidden="true" />
        <div className={styles["update-backdrop"]} aria-hidden="true" />

        {/* 最新のアップデート情報 */}
        <section className={styles["update"]} aria-labelledby="version">
          <p className={`mt-[1.54vw] text-[2.82vw] tracking-[.23em] text-lime desktop:mt-0 desktop:text-[.68vw] ${styles["update-label"]}`}>
            LATEST UPDATE
          </p>

          {/* バージョン表記。読み上げ用に、分割前の文字列も置く */}
          <h2 id="version">
            <span className="sr-only">
              {versionLabel}{gameSite.version} {dict.hero.available}
            </span>
            <span aria-hidden="true">
              {revealChars(versionLabel, 0)}
              <strong>{revealChars(gameSite.version, numberStart)}</strong>
              {revealChars(" ", spaceStart)}
              <span className={styles["available"]}>
                {revealChars(dict.hero.available, availableStart)}
              </span>
            </span>
          </h2>

          {/* アップデートの画像 */}
          <div
            className={`relative -ml-[2.82vw] mt-[1.5vw] h-[20.51vw] w-[calc(100%_+_5.6vw)] overflow-hidden ${styles["frame"]} after:pointer-events-none after:absolute after:inset-0 after:border after:border-white
              desktop:absolute desktop:top-[.7vw] desktop:left-[calc(100%_+_2.6vw)] desktop:mt-0 desktop:ml-0 desktop:h-[4.4vw] desktop:w-[18vw]`}
            aria-hidden="true"
          >
            <Image
              src="/eclipse/news/news-1.webp"
              alt=""
              fill
              sizes="(min-width: 761px) 18vw, 95vw"
              className="object-cover"
            />

            {/* 再生ボタンと文字 */}
            <div className="absolute inset-0 flex items-center gap-[4.1vw] bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-black)_70%,transparent),transparent_60%)] pl-[4.1vw] text-white desktop:gap-[1.04vw] desktop:pl-[1.04vw]">
              {/* 再生ボタン */}
              <span className="flex h-[11.28vw] w-[11.28vw] flex-none items-center justify-center rounded-full border border-white desktop:h-[2.4vw] desktop:w-[2.4vw]">
                <span className="ml-[.72vw] h-[4.1vw] w-[3.33vw] bg-white [clip-path:polygon(0_0,100%_50%,0_100%)] desktop:ml-[.14vw] desktop:h-[.83vw] desktop:w-[.68vw]" />
              </span>

              {/* 2段の文字 */}
              <span className="flex flex-col gap-[1.03vw] leading-none desktop:gap-[.21vw]">
                <span className="text-[3.08vw] tracking-[.4em] desktop:text-[.68vw]">TRAILER</span>
                <span className="text-[2.31vw] tracking-[.4em] desktop:text-[.52vw]">WATCH NOW</span>
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* DLCの最新ニュース */}
      <HeroNews
        locale={locale}
        dict={dict}
        newsItems={newsItems}
        className={`absolute top-[209.74vw] right-[6.15vw] left-[6.15vw] pt-[5.13vw] text-white ${styles["frame"]}
          desktop:top-[calc(44.45vw_-_var(--shift))] desktop:right-[2.5vw] desktop:left-[67.55vw] desktop:min-h-[8.95vw] desktop:border-l desktop:border-l-white/50 desktop:pt-0 desktop:pl-[1.5vw]`}
      />

      {/* ダウンロードコンテンツのフロッピー */}
      <Floppy
        label="NEW"
        title={dict.hero.dlc}
        className={`hidden absolute right-[6.15vw] bottom-[17.44vw] left-[6.15vw] h-[35.9vw] ${styles["frame"]}
          desktop:top-[calc(41.4vw_-_var(--shift))] desktop:right-[2.5vw] desktop:bottom-auto desktop:left-auto desktop:h-[12vw] desktop:w-[28vw] desktop:origin-bottom-right desktop:scale-[.8]`}
      />
    </section>
  );
}
