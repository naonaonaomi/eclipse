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

      <section className={styles["intro"]} aria-labelledby="tagline">
        <h1 id="tagline">
          {dict.hero.taglineFirst}
          <br />
          {dict.hero.taglineSecond}
        </h1>
        <p>{dict.hero.taglineDescription}</p>
      </section>

      <div
        className={styles["micro"] + " " + styles["left-micro"]}
        aria-hidden="true"
      >
        HUMAN<br />
        ANDROID<br />
        GHOST<br />
        AND YOU<span></span>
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

      <div
        className={styles["main-logo"]}
        role="img"
        aria-label="ECLIPSE GHOST AWAKENING"
      >
        <div>
          E C L<span className={styles["star"]}></span>P S E
        </div>
        <span className={styles["subtitle"]}>
          G H O S T&nbsp; A W A K E N I N G
        </span>
      </div>

      <div className={styles["purple-wedge"]} aria-hidden="true"></div>
      <div className={styles["panel-shadow"]} aria-hidden="true"></div>
      <div className={styles["update-backdrop"]} aria-hidden="true"></div>

      <section className={styles["update"]} aria-labelledby="version">
        <p className={styles["eyebrow"]}>LATEST UPDATE</p>
        <h2 id="version">
          Version <strong>{gameSite.version}</strong>{" "}
          <span>{dict.hero.available}</span>
        </h2>
        <p className={styles["update-copy"]}>{dict.hero.updateCopy}</p>
      </section>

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
      <div className={styles["platforms"]}>
        <Image
          src="/eclipse/platform-logos/Nintendo_Switch_white.svg"
          alt="Nintendo Switch"
          width={716}
          height={765}
          className={styles["platform-logo-symbol"]}
        />
        <Image
          src="/eclipse/platform-logos/Nintendo_Switch2_white.svg"
          alt="Nintendo Switch 2"
          width={355}
          height={317}
          className={styles["platform-logo-symbol"]}
        />
        <Image
          src="/eclipse/platform-logos/PlayStation_5_white.svg"
          alt="PlayStation 5"
          width={991}
          height={216}
          className={styles["platform-logo-wide"]}
        />
        <Image
          src="/eclipse/platform-logos/Xbox_white.svg"
          alt="Xbox Series X|S"
          width={1483}
          height={472}
          className={styles["platform-logo-wide"]}
        />
        <Image
          src="/eclipse/platform-logos/steam-white.svg"
          alt="Steam"
          width={255}
          height={77}
          className={styles["platform-logo-wide"]}
        />
      </div>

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

      <div className={styles["slide-count"]} aria-label="キービジュアル 1 / 3">
        01<span></span>03
      </div>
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
