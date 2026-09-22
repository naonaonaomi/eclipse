// ゲームの世界観と主要な導線を最初に伝えるHEROセクション

import Image from "next/image";
import Link from "next/link";
import { gameSite } from "@/lib/constants/eclipse-site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Hero.module.css";
export default function Hero({ locale, dict }: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section className={styles["hero"]} id="top">
      <div className={styles["scene"]} aria-hidden="true">
        <Image
          src="/eclipse/hero/hero-background.png"
          alt=""
          fill
          sizes="100vw"
          preload
          className={styles.sceneImage}
        />
      </div>

      <div
        className={styles["micro"] + " " + styles["right-micro"]}
        aria-hidden="true"
      >
        STILL<br />
        HUMAN?<br />
        STILL<br />
        ALIVE?<span></span>
      </div>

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
          className={styles["subtitle"]}
          aria-hidden="true"
        >
          G H O S T&nbsp; A W A K E N I N G
        </span>
      </h1>

      {/* アップデート情報と購入導線をまとめたパネル */}
      <div className={styles["panel"]}>
        {/* 背景の影 */}
        <div className={styles["purple-wedge"]} aria-hidden="true"></div>
        <div className={styles["panel-shadow"]} aria-hidden="true"></div>
        <div className={styles["update-backdrop"]} aria-hidden="true"></div>

        {/* 最新のアップデート情報 */}
        <section className={styles["update"]} aria-labelledby="version">
          <p className={styles["eyebrow"]}>LATEST UPDATE</p>
          <h2 id="version">
            Version <strong>{gameSite.version}</strong>{" "}
            <span>{dict.hero.available}</span>
          </h2>
          <p className={styles["update-copy"]}>{dict.hero.updateCopy}</p>
        </section>

        {/* 購入ボタン */}
        <Link
          className={styles["buy-button"]}
          href={localePath(locale, "/eclipse/products")}
        >
          <span>
            BUY NOW
            <small>{dict.hero.buyCaption}</small>
          </span>
          <span className={styles["arrow"]} aria-hidden="true">
            ⟶
          </span>
        </Link>

        {/* トレイラーリンク */}
        <Link
          className={styles["trailer"]}
          href={localePath(locale, "/eclipse/movie")}
          aria-label={dict.hero.watchPv}
        >
          <span className={styles["play"]} aria-hidden="true"></span>
          <span>
            GAME TRAILER
            <small>WATCH NOW</small>
          </span>
        </Link>

        {/* 対応プラットフォーム */}
        <div
          className="absolute top-[388px] left-[24px] flex h-[24px] w-[calc(100%_-_48px)] items-center justify-between gap-0
            desktop:top-[23.2vw] desktop:left-[2.7vw] desktop:h-[3.3vw] desktop:w-[43.4vw] desktop:justify-normal desktop:gap-[2vw]"
        >
          <Image
            src="/eclipse/platform-logos/Nintendo_Switch_white.svg"
            alt="Nintendo Switch"
            width={716}
            height={765}
            className="h-[84%] w-auto"
          />
          <Image
            src="/eclipse/platform-logos/Nintendo_Switch2_white.svg"
            alt="Nintendo Switch 2"
            width={355}
            height={317}
            className="h-[84%] w-auto"
          />
          <Image
            src="/eclipse/platform-logos/PlayStation_5_white.svg"
            alt="PlayStation 5"
            width={991}
            height={216}
            className="h-[58%] w-auto"
          />
          <Image
            src="/eclipse/platform-logos/Xbox_white.svg"
            alt="Xbox Series X|S"
            width={1483}
            height={472}
            className="h-[58%] w-auto"
          />
          <Image
            src="/eclipse/platform-logos/steam-white.svg"
            alt="Steam"
            width={255}
            height={77}
            className="h-[58%] w-auto"
          />
        </div>
      </div>

      {/* 最新のニュース */}
      <section className={styles["news"]} aria-labelledby="news-title">
        <div className={styles["news-heading"]}>
          <h2 id="news-title">NEWS</h2>
          <span></span>
          <Link href={localePath(locale, "/eclipse/news")}>
            MORE <span aria-hidden="true">⟶</span>
          </Link>
        </div>
        <ul>
          <li>
            <Link href={localePath(locale, "/eclipse/news")}>
              <time dateTime="2025-04-24">2025.04.24</time>
              <span>{dict.hero.newsUpdate}</span>
              <b>NEW</b>
            </Link>
          </li>
          <li>
            <Link href={localePath(locale, "/eclipse/news")}>
              <time dateTime="2025-04-18">2025.04.18</time>
              <span>{dict.hero.newsDlc}</span>
            </Link>
          </li>
          <li>
            <Link href={localePath(locale, "/eclipse/news")}>
              <time dateTime="2025-04-10">2025.04.10</time>
              <span>{dict.hero.newsMaintenance}</span>
            </Link>
          </li>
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
