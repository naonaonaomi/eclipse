// NEWSセクションのカード一覧。ドラッグ・キーボード・下のスクロールバーで横に動かせる

"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import ScrollBar from "@/components/eclipse/common/ScrollBar";
import type { NewsItem } from "@/lib/constants/eclipse-news";
import useDragScroll from "@/lib/hooks/useDragScroll";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { clamp } from "@/lib/utils/number";
import { maxScroll } from "@/lib/utils/scroll";
import styles from "./NewsCards.module.css";
import { allCategories, type NewsFilterValue } from "./NewsFilter";

// カードとして並べる記事の上限
const carouselNewsCount = 45;

// 各カードを左端に合わせるスクロール位置。末尾まで送っても届かないカードは、末尾の位置にまとめる
function cardStarts(track: HTMLElement) {
  const cards = Array.from(track.children) as HTMLElement[];
  const maximum = maxScroll(track);

  return cards.map((card) => {
    const start = card.offsetLeft - cards[0].offsetLeft;

    return start > maximum - 2 ? maximum : start;
  });
}

export default function NewsCards({ dict, newsItems, category }: {
  dict: Pick<Dictionary, "news">;
  newsItems: readonly NewsItem[]; // 公開日を付けた記事の一覧
  category: NewsFilterValue;      // 絞り込みで選択中のカテゴリ
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const requested = useRef<number | null>(null); // キー操作で向かっている途中のスクロール位置
  const frame = useRef(0);
  const shownCategory = useRef(category);        // いま並べているカードのカテゴリ
  const [current, setCurrent] = useState(0);     // 左端にいちばん近いカードの番号（0始まり）

  // 選んだカテゴリの記事を、新しい順に上限まで並べる
  const carouselItems = newsItems
    .filter((item) => category === allCategories || item.category === category)
    .slice(0, carouselNewsCount);

  // 向かっていた位置を忘れる
  const releaseRequested = () => {
    requested.current = null;
  };

  // マウスのドラッグと、離したあとの慣性スクロール
  const { stop: stopGlide, props: dragProps } = useDragScroll({ onStart: releaseRequested });

  // ホイールやスクロールバーの操作が始まったら、進行中の自動スクロールをやめる
  const interrupt = () => {
    releaseRequested();
    stopGlide();
  };

  // 今のスクロール位置から、左端にいちばん近いカードを求める
  const updateView = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const position = clamp(track.scrollLeft, 0, maxScroll(track));
    const starts = cardStarts(track);

    // 向かっていた位置に着いたら忘れる
    if (requested.current !== null && Math.abs(position - requested.current) < 1) requested.current = null;

    setCurrent(starts.reduce((nearest, start, index) => (
      Math.abs(start - position) < Math.abs(starts[nearest] - position) ? index : nearest
    ), 0));
  }, []);

  // 表示幅が変わったら求め直す。監視を始めた直後にも1回呼ばれる
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new ResizeObserver(updateView);
    observer.observe(track);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [updateView]);

  // カテゴリを切り替えたら先頭へ戻し、カードを下からふわっと出す
  useEffect(() => {
    const track = trackRef.current;

    requested.current = null;
    stopGlide();
    track?.scrollTo({ left: 0, behavior: "instant" });

    // 最初の表示では動かさない
    if (!track || shownCategory.current === category) return;
    shownCategory.current = category;

    // 動きを減らす設定のときは動かさない
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    track.animate(
      [{ opacity: 0, transform: "translateY(3%)" }, { opacity: 1, transform: "none" }],
      { duration: 300, easing: "ease-out" },
    );
  }, [category, stopGlide]);

  // 矢印キーでカード1枚ぶん、Home と End で端まで送る
  const handleTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const track = event.currentTarget;
    const maximum = maxScroll(track);
    // 連打しても次へ進めるよう、向かっている途中の位置を起点にする
    const origin = requested.current ?? track.scrollLeft;
    let left: number;

    switch (event.key) {
      case "ArrowRight":
        left = cardStarts(track).find((start) => start > origin + 1) ?? maximum;
        break;
      case "ArrowLeft":
        left = cardStarts(track).findLast((start) => start < origin - 1) ?? 0;
        break;
      case "Home":
        left = 0;
        break;
      case "End":
        left = maximum;
        break;
      default:
        return;
    }

    event.preventDefault();
    stopGlide();
    requested.current = left;
    // 動きを減らす設定のときは即座に動かす
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left, behavior: reduceMotion ? "instant" : "smooth" });
  };

  // 読み上げ用の現在位置
  const status = dict.news.status
    .replace("{current}", String(current + 1))
    .replace("{total}", String(carouselItems.length));

  return (
    <div className={styles["news-cards"]}>
      {/* カード一覧 */}
      <div
        role="region"
        aria-roledescription={dict.news.carouselRole}
        aria-label={dict.news.carouselLabel}
      >
        <div
          ref={trackRef}
          className={`scroll-track ${styles["track"]}`}
          id="news-track"
          tabIndex={0}
          onScroll={() => {
            cancelAnimationFrame(frame.current);
            frame.current = requestAnimationFrame(updateView);
          }}
          onScrollEnd={releaseRequested}
          {...dragProps}
          onWheel={interrupt}
          onKeyDown={handleTrackKeyDown}
          aria-label={dict.news.trackLabel}
        >
          {carouselItems.map((item) => {
            const text = dict.news.items[item.slug];

            return (
              <article
                key={item.slug}
                className={styles["card"]}
              >
                {/* カード本体。記事のページがまだないので href を付けず、押しても何も起きない */}
                <a className={styles["shell"]}>
                  <div className={styles["art"]}>
                    <Image
                      src={`/eclipse/news/news-${item.id}.webp`}
                      alt={text.imageAlt ?? ""}
                      fill
                      sizes="(min-width: 761px) 16vw, 64vw"
                    />
                    {/* 今の状況 */}
                    {item.state && <span className={styles["state"]}>{dict.news.states[item.state]}</span>}
                  </div>
                  <div className={styles["content"]}>
                    {/* 日付とカテゴリ */}
                    <div className={styles["meta"]}>
                      <time dateTime={item.date.replaceAll(".", "-")}>{item.date}</time>
                      <span className={styles["category"]}>{item.category}</span>
                    </div>
                    <h3>{text.title}</h3>
                    <p>{text.body}</p>
                  </div>
                  <span className={styles["view-more"]} aria-hidden="true">
                    <span className={styles["line"]}>
                      <MdOutlineKeyboardArrowRight className="absolute top-1/2 -right-[1.26vw] h-[3.84vw] w-[3.84vw] flex-none -translate-y-1/2 desktop:-right-[.31vw] desktop:h-[.94vw] desktop:w-[.94vw]" />
                    </span>
                    <span>VIEW MORE</span>
                    <span className={styles["tail"]} />
                  </span>
                </a>
              </article>
            );
          })}
        </div>
      </div>

      {/* スクロールバー。カテゴリが変わったら作り直し、つまみの幅を測り直す */}
      <div className="scroll-footer">
        <ScrollBar
          key={category}
          targetRef={trackRef}
          controls="news-track"
          label={dict.news.scrollbarLabel}
          status={status}
          onScrub={interrupt}
          className="scroll-bar-place! desktop:left-[50.5%]!"
        />
      </div>

      <p className="sr-only" role="status" aria-live="polite">{status}</p>
    </div>
  );
}
