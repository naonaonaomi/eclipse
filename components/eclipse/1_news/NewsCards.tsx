// NEWSセクションのカード一覧。マウスのドラッグ・キーボード・下部のスクロールバーで横に動かせる

"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import ScrollBar from "@/components/eclipse/common/ScrollBar";
import { newsCategoryAccents, type NewsItem } from "@/lib/constants/eclipse-news";
import useDragScroll from "@/lib/hooks/useDragScroll";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { clamp } from "@/lib/utils/number";
import { maxScroll } from "@/lib/utils/scroll";
import styles from "./NewsCards.module.css";
import { allCategories, type NewsFilterValue } from "./NewsFilter";

// カードとして並べる記事の件数
const carouselNewsCount = 45;

// 各カードを左端に合わせるためのスクロール位置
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
  const requested = useRef<number | null>(null); // 矢印キーで向かっている途中のスクロール位置
  const frame = useRef(0);
  const [current, setCurrent] = useState(0);     // 左端にいちばん近いカードの番号（0始まり）

  // カードとして並べる記事。選んだカテゴリの中から、新しい順に carouselNewsCount 件まで
  const carouselItems = newsItems
    .filter((item) => category === allCategories || item.category === category)
    .slice(0, carouselNewsCount);

  // 今のスクロール位置を読み取り、読み上げ用の状態へ反映する
  const updateView = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maximum = maxScroll(track);
    const position = clamp(track.scrollLeft, 0, maximum);
    const starts = cardStarts(track);
    let nearest = 0;
    starts.forEach((start, index) => {
      if (Math.abs(start - position) < Math.abs(starts[nearest] - position)) nearest = index;
    });

    if (requested.current !== null && Math.abs(position - requested.current) < 1) {
      requested.current = null;
    }

    setCurrent(nearest);
  }, []);

  // 表示幅が変わったら状態を取り直す。監視を始めた直後にも1回呼ばれる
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

  // スクロールが止まったら、矢印キーで向かっていた位置を忘れる
  const releaseRequested = () => {
    requested.current = null;
  };

  // マウスのドラッグと、離したあとの慣性スクロール
  const { stop: stopGlide, props: dragProps } = useDragScroll({ onStart: releaseRequested });

  // ホイール・スクロールバーの操作が始まったら、進行中の自動スクロールをやめる
  const interrupt = () => {
    releaseRequested();
    stopGlide();
  };

  // カテゴリを切り替えたら先頭へ戻し、並べ直したカードに合わせて状態を取り直す
  useEffect(() => {
    requested.current = null;
    stopGlide();
    trackRef.current?.scrollTo({ left: 0, behavior: "instant" });
    updateView();
  }, [category, updateView, stopGlide]);

  // 指定した位置へなめらかにスクロールする。動きを減らす設定のときは即座に動かす
  const scrollToPosition = (position: number) => {
    const track = trackRef.current;
    if (!track) return;

    stopGlide();
    const left = clamp(position, 0, maxScroll(track));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requested.current = left;
    track.scrollTo({ left, behavior: reduceMotion ? "instant" : "smooth" });
  };

  // カード1枚分だけ前後へ動かす。連打しても、向かっている途中の位置を起点に次へ進む
  const moveByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    const maximum = maxScroll(track);
    const origin = requested.current ?? track.scrollLeft;
    const starts = cardStarts(track);
    const ahead = direction > 0
      ? starts.filter((start) => start > origin + 1)
      : starts.filter((start) => start < origin - 1).reverse();
    const target = ahead[0] ?? (direction > 0 ? maximum : 0);
    scrollToPosition(target);
  };

  const handleTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;

    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      moveByCard(event.key === "ArrowRight" ? 1 : -1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      scrollToPosition(event.key === "Home" ? 0 : maxScroll(track));
    }
  };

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
          className={styles["track"]}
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
                data-accent={newsCategoryAccents[item.category]}
              >
                {/* カード本体 */}
                <a
                  className={styles["shell"]}
                  href="about:blank"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className={styles["art"]}>
                    <Image
                      src={`/eclipse/news/news-${item.id}.webp`}
                      alt={text.imageAlt ?? ""}
                      fill
                      sizes="(min-width: 761px) 16vw, 64vw"
                    />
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
                    <span className={styles["tail"]}></span>
                  </span>
                </a>
              </article>
            );
          })}
        </div>
      </div>

      {/* スクロールバー。カードの枚数が変わったら作り直し、つまみの幅を測り直させる */}
      <div className={styles["footer"]}>
        <ScrollBar
          key={category}
          targetRef={trackRef}
          controls="news-track"
          label={dict.news.scrollbarLabel}
          status={status}
          onScrub={interrupt}
          className={styles["scrollbar"]}
        />
      </div>

      <p className="sr-only" role="status" aria-live="polite">{status}</p>
    </div>
  );
}
