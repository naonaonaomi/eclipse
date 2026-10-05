// 最新ニュースを横スクロールのカードで見せるNEWSセクション

import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import NewsCarousel from "./NewsCarousel";
import styles from "./News.module.css";

export default function News({ locale, dict }: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <section
      className={styles["news"]}
      id="news"
      aria-labelledby="news-heading"
    >
      {/* 背景の斜めストライプ */}
      <div className={styles["background-mark"]} aria-hidden="true"></div>

      {/* 見出し */}
      <header className={styles["header"]}>
        <div className={styles["wordmark"]}>
          <h2 id="news-heading">NEWS</h2>
        </div>
        <div className={styles["copy"]}>
          <p className={styles["lead"]}>{dict.news.heading}</p>
          <p className={styles["tagline"]}>
            STAY CONNECTED<br />
            TO A CHANGING WORLD.
          </p>
        </div>
        <div className={styles["rule"]} aria-hidden="true"></div>
      </header>

      <NewsCarousel locale={locale} dict={{ news: dict.news }} />
    </section>
  );
}
