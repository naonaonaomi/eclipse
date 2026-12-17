// ゲームの世界観と主要な導線を最初に伝えるHEROセクション

import Image from "next/image";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import PlayMark from "@/components/common/media/PlayMark";
import RiseIn from "@/components/common/section/RiseIn";
import SlantButton from "@/components/common/ui/SlantButton";
import { newsImage, type NewsItem, type NewsSlug } from "@/lib/constants/news";
import { gameSite, platformLogos, productsPath, socialLinks } from "@/lib/constants/site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Hero.module.css";
import HeroNews from "./HeroNews";
import HeroTrailer from "./HeroTrailer";

// 公式SNSの名前ごとのアイコン
const socialIcons: Record<(typeof socialLinks)[number]["label"], IconType> = {
  X: FaXTwitter,
  YouTube: FaYoutube,
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  TikTok: FaTiktok,
  Email: MdOutlineMail,
};

// アップデートのトレーラーを公開した記事
const trailerSlug: NewsSlug = "ver-1-2-announce";

// Version表記の先頭の文字
const versionLabel = "Version ";

// 文字をつなげて書く文字（アラビア文字）
const joinedScript = /\p{Script=Arabic}/u;

// 文字列を1文字ずつの span に分ける。つなげて書く文字は分けない。--i は現れる順番
function revealChars(text: string, offset: number) {
  const chars = joinedScript.test(text) ? [text] : Array.from(text);

  return chars.map((char, index) => (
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
  // Version表記の区切りごとの、通し番号のはじまり
  const numberStart = versionLabel.length;
  const spaceStart = numberStart + gameSite.version.length;
  const availableStart = spaceStart + 1;
  const trailer = newsItems.find((item) => item.slug === trailerSlug);

  return (
    <section className={styles["hero"]} id="top">
      {/* 背景のキービジュアル */}
      <div className={styles["scene"]} aria-hidden="true">
        <Image
          src="/hero/hero.png"
          alt=""
          fill
          sizes="(min-width: 761px) 100vw, 306vw"
          quality={90}
          preload
          fetchPriority="high"
          className={styles["scene-image"]}
        />
      </div>

      {/* 公式SNS */}
      <RiseIn
        className={`absolute right-[6.15vw] bottom-[10.26vw] left-[6.15vw] text-white ${styles["sns"]}
          desktop:top-[var(--top)] desktop:right-[2.4vw] desktop:bottom-auto desktop:left-auto`}
        mobileOnly
      >
        <nav
          className="flex flex-col items-center gap-[2.05vw] desktop:gap-[calc(var(--unit)_*_1.25)]"
          id="hero-sns"
          aria-labelledby="follow-us"
        >
          <span
            className="text-[2.82vw] font-semibold tracking-[.4em]
              desktop:text-[length:calc(var(--unit)_*_.57)] desktop:[writing-mode:vertical-rl]"
            id="follow-us"
          >
            FOLLOW US
          </span>
          <ul className={`flex items-center desktop:flex-col desktop:gap-[calc(var(--unit)_*_.25)] ${styles["sns-frame"]}`}>
            {socialLinks.map((item) => {
              const Icon = socialIcons[item.label];
              const external = item.href.startsWith("http");

              return (
                <li key={item.label} className="flex items-center desktop:flex-col">
                  {/* 区切り線 */}
                  {!external && (
                    <span
                      className="mx-[2.05vw] h-[4.1vw] w-[1px] flex-none bg-white/50
                        desktop:mx-0 desktop:my-[calc(var(--unit)_*_.5)] desktop:h-[1px] desktop:w-[calc(var(--unit)_*_1.5)]"
                      aria-hidden="true"
                    />
                  )}
                  <a
                    className="flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] items-center justify-center
                      transition-[color] duration-200 hover:text-lime motion-reduce:transition-none
                      desktop:h-[calc(var(--unit)_*_2.25)] desktop:min-h-0 desktop:w-[calc(var(--unit)_*_2.25)] desktop:min-w-0"
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    aria-label={item.label}
                  >
                    <Icon
                      className="h-[5.64vw] w-[5.64vw] flex-none desktop:h-[calc(var(--unit)_*_1.3)] desktop:w-[calc(var(--unit)_*_1.3)]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </RiseIn>

      {/* ロゴ */}
      <h1 className={`${styles["main-logo"]} ${styles["fade-in"]}`}>
        {/* 白と黒のロゴ */}
        {(["white", "black"] as const).map((color) => (
          <Image
            key={color}
            src={`/logo/${color}.png`}
            alt={`${gameSite.title} ${dict.hero.subtitle}`}
            width={2021}
            height={410}
            sizes="(min-width: 761px) 40vw, 88vw"
            className={`${color === "white" ? "desktop:hidden" : "hidden desktop:block"} ${styles["logo-mark"]}`}
          />
        ))}
      </h1>

      {/* 購入導線と対応プラットフォーム */}
      <div
        className={`absolute top-[98.46vw] left-[6.15vw] flex w-[calc(100%_-_12.31vw)] flex-col items-center gap-[5.15vw] ${styles["fade-in"]}
          desktop:top-[calc(32vw_-_var(--shift)_*_.5)] desktop:left-[3.35vw] desktop:w-auto desktop:flex-row desktop:gap-[1.2vw]`}
      >
        {/* 購入ボタン */}
        <div className={`glow-lime flex flex-none ${styles["buy"]}`}>
          <SlantButton
            className="min-w-[58vw] shrink-0 px-[13vw] tracking-[.8vw] desktop:min-w-[16vw] desktop:px-[3.8vw] desktop:tracking-[.23vw]"
            arrowClassName="right-[8.56vw] desktop:right-[2.2vw]"
            size="small"
            href={localePath(locale, productsPath)}
            shine
            triangle
          >
            {dict.hero.buyNow}
          </SlantButton>
        </div>

        {/* 対応プラットフォーム */}
        <div
          className="flex h-[7.4vw] w-full items-center justify-between px-[5.15vw]
            desktop:h-[2.4vw] desktop:w-auto desktop:shrink-0 desktop:justify-normal desktop:gap-[1.6vw] desktop:px-0"
        >
          {/* 白と黒のロゴ */}
          {platformLogos.flatMap((logo, index) => (["white", "black"] as const).map((color) => (
            <Image
              key={logo.name + color}
              src={`/platform-logos/${logo.file}${color}.svg`}
              alt={logo.name}
              width={logo.width}
              height={logo.height}
              className={`${color === "white" ? "desktop:hidden" : "hidden desktop:block"} ${logo.size} w-auto ${styles["platform-logo"]}`}
              style={{ "--i": index } as CSSProperties}
            />
          )))}
        </div>
      </div>

      {/* アップデート情報のパネル */}
      <div className={styles["panel"]}>
        {/* 背景の影 */}
        <div className={styles["panel-shadow"]} aria-hidden="true" />
        <div className={styles["purple-wedge"]} aria-hidden="true" />
        <div className={styles["update-backdrop"]} aria-hidden="true" />

        {/* 最新のアップデート情報 */}
        <section className={styles["update"]} aria-labelledby="version">
          <p className={`mt-[1.54vw] text-[2.82vw] tracking-[.23em] text-lime desktop:mt-0 desktop:text-[.68vw] ${styles["update-label"]}`}>
            LATEST UPDATE
          </p>

          {/* バージョン表記 */}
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
          {trailer && (
            <HeroTrailer
              item={trailer}
              dict={dict}
              className={`relative mt-[1.5vw] -ml-[2.82vw] h-[20.51vw] w-[calc(100%_+_5.6vw)] overflow-hidden ${styles["frame"]}
                after:pointer-events-none after:absolute after:inset-0 after:border after:border-white
                desktop:absolute desktop:top-[.7vw] desktop:left-[calc(100%_+_2.6vw)]
                desktop:mt-0 desktop:ml-0 desktop:h-[4.4vw] desktop:w-[18vw]`}
            >
              <Image
                src={newsImage(trailer.id)}
                alt=""
                fill
                sizes="(min-width: 761px) 18vw, 95vw"
                className="object-cover"
              />

              {/* 再生ボタンと文字 */}
              <span
                className="absolute inset-0 flex items-center gap-[4.1vw]
                  bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-black)_75%,transparent),color-mix(in_srgb,var(--color-black)_60%,transparent)_35%,transparent_65%)]
                  pl-[4.1vw] text-white
                  desktop:gap-[1.04vw] desktop:pl-[1.04vw]"
              >
                {/* 再生ボタン */}
                <PlayMark />

                {/* 2段の文字 */}
                <span className="flex flex-col gap-[1.03vw] leading-none desktop:gap-[.21vw]">
                  <span className="text-[3.08vw] tracking-[.4em] desktop:text-[.68vw]">TRAILER</span>
                  <span className="text-[2.31vw] tracking-[.4em] desktop:text-[.52vw]">WATCH NOW</span>
                </span>
              </span>
            </HeroTrailer>
          )}
        </section>
      </div>

      {/* DLCの最新ニュース */}
      <RiseIn
        className={`absolute top-[209.74vw] right-[6.15vw] left-[6.15vw] pt-[5.13vw] text-white ${styles["frame"]}
          desktop:top-[calc(44.45vw_-_var(--shift))] desktop:right-[2.5vw] desktop:left-[67.55vw] desktop:min-h-[8.95vw] desktop:border-l
          desktop:border-l-white/50 desktop:pt-0 desktop:pl-[1.5vw]`}
        mobileOnly
      >
        <HeroNews
          locale={locale}
          dict={dict}
          newsItems={newsItems}
        />
      </RiseIn>
    </section>
  );
}
