// NEWSセクションのカード一覧。矢印ボタン・キーボード・下部のスクロールバーで横に動かせる

"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md";
import { carouselNewsCount, newsCategoryAccents, newsItems } from "@/lib/constants/eclipse-news";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./NewsCarousel.module.css";

// スクロール位置から決まる表示状態
type View = {
  current: number;  // 左端にいちばん近いカードの番号（0始まり）
  progress: number; // スクロールの進み具合（0〜1）
  ratio: number;    // 全体のうち画面に見えている割合（0〜1）
  atStart: boolean; // 先頭までスクロールしているか
  atEnd: boolean;   // 末尾までスクロールしているか
};

// カードとして並べる最新の記事
const carouselItems = newsItems.slice(0, carouselNewsCount);

// 矢印ボタン1回で送るカードの枚数
const cardsPerClick = 3;

// 前後へ送る丸い矢印ボタンの見た目。PCでだけ、カードの左右に出す
const arrowButton = "absolute top-[calc(50%-2.29vw)] z-4 hidden size-[4.01vw] min-h-[44px] min-w-[44px] cursor-pointer place-items-center rounded-full border-2 border-black bg-white/93 transition duration-200 hover:enabled:bg-lime-hover disabled:cursor-default disabled:opacity-40 desktop:grid";

// 値を最小と最大の間に収める
function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value));
}

// スクロールできる最大の距離
function maxScroll(track: HTMLElement) {
  return Math.max(0, track.scrollWidth - track.clientWidth);
}

// 各カードを左端に合わせるためのスクロール位置
// 末尾より先や、端数の丸めで末尾と1〜2pxだけずれる位置は、末尾そのものとして扱う
function cardStarts(track: HTMLElement) {
  const cards = Array.from(track.children) as HTMLElement[];
  const maximum = maxScroll(track);

  return cards.map((card) => {
    const start = card.offsetLeft - cards[0].offsetLeft;

    return start > maximum - 2 ? maximum : start;
  });
}

export default function NewsCarousel({ locale, dict }: {
  locale: Locale;
  dict: Pick<Dictionary, "news">;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollbarRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const requested = useRef<number | null>(null); // 矢印で向かっている途中のスクロール位置
  const drag = useRef<{ pointerId: number; offset: number } | null>(null);
  const frame = useRef(0);
  const [view, setView] = useState<View>({ current: 0, progress: 0, ratio: 1, atStart: true, atEnd: false });
  const [dragging, setDragging] = useState(false);

  // 今のスクロール位置を読み取り、つまみ・矢印・読み上げ用の状態へ反映する
  const updateView = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maximum = maxScroll(track);
    const position = clamp(track.scrollLeft, 0, maximum);
    const starts = cardStarts(track);
    let current = 0;
    starts.forEach((start, index) => {
      if (Math.abs(start - position) < Math.abs(starts[current] - position)) current = index;
    });

    if (requested.current !== null && Math.abs(position - requested.current) < 1) {
      requested.current = null;
    }

    const next: View = {
      current,
      progress: maximum > 0 ? position / maximum : 0,
      ratio: track.clientWidth / Math.max(1, track.scrollWidth),
      atStart: position < 1,
      atEnd: maximum - position < 1,
    };
    setView((previous) => (
      Object.entries(next).every(([key, value]) => previous[key as keyof View] === value) ? previous : next
    ));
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

  // 指定した位置へスクロールする。smooth が false のときはアニメーションなしで即座に動かす
  const scrollToPosition = (position: number, smooth = true) => {
    const track = trackRef.current;
    if (!track) return;

    const left = clamp(position, 0, maxScroll(track));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requested.current = smooth ? left : null;
    track.scrollTo({ left, behavior: smooth && !reduceMotion ? "smooth" : "instant" });
    if (!smooth) updateView();
  };

  // カード count 枚分だけ前後へ動かす。連打しても、向かっている途中の位置を起点に次へ進む
  // 残りが count 枚に満たないときは端まで送る
  const moveByCard = (direction: 1 | -1, count = 1) => {
    const track = trackRef.current;
    if (!track) return;

    const maximum = maxScroll(track);
    const origin = requested.current ?? track.scrollLeft;
    const starts = cardStarts(track);
    const ahead = direction > 0
      ? starts.filter((start) => start > origin + 1)
      : starts.filter((start) => start < origin - 1).reverse();
    const target = ahead[Math.min(count, ahead.length) - 1] ?? (direction > 0 ? maximum : 0);
    scrollToPosition(target);
  };

  // タッチ・ホイール・スクロールバーの操作は、矢印によるスクロールより優先する
  const releaseRequested = () => {
    requested.current = null;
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

  // ドラッグ中のポインター位置に合わせてスクロールする
  const scrubTo = (clientX: number) => {
    const track = trackRef.current;
    const scrollbar = scrollbarRef.current;
    const thumb = thumbRef.current;
    if (!track || !scrollbar || !thumb || !drag.current) return;

    const travel = scrollbar.clientWidth - thumb.offsetWidth;
    const x = clientX - scrollbar.getBoundingClientRect().left - drag.current.offset;
    scrollToPosition(travel > 0 ? clamp(x / travel, 0, 1) * maxScroll(track) : 0, false);
  };

  // つまみを掴むとドラッグ開始。レールを押したときは、つまみの中央をその位置へ移す
  const handleScrollbarPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const scrollbar = scrollbarRef.current;
    const thumb = thumbRef.current;
    if (!track || !scrollbar || !thumb) return;
    if (event.button !== 0 || maxScroll(track) < 1 || drag.current) return;

    event.preventDefault();
    scrollbar.focus({ preventScroll: true });
    // 進行中のスムーススクロールを止めてから、つまみを直接動かす
    scrollToPosition(track.scrollLeft, false);

    const box = thumb.getBoundingClientRect();
    const onThumb = thumb.contains(event.target as Node);
    drag.current = {
      pointerId: event.pointerId,
      offset: onThumb ? event.clientX - box.left : box.width / 2,
    };
    setDragging(true);
    scrollbar.setPointerCapture(event.pointerId);
    if (!onThumb) scrubTo(event.clientX);
  };

  const handleScrollbarPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId === event.pointerId) scrubTo(event.clientX);
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId !== event.pointerId) return;

    drag.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    updateView();
  };

  const handleScrollbarKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;

    const step = track.clientWidth / 10;
    const targets: Record<string, number> = {
      ArrowLeft: track.scrollLeft - step,
      ArrowRight: track.scrollLeft + step,
      PageUp: track.scrollLeft - track.clientWidth,
      PageDown: track.scrollLeft + track.clientWidth,
      Home: 0,
      End: maxScroll(track),
    };
    if (event.key in targets) {
      event.preventDefault();
      scrollToPosition(targets[event.key], false);
    }
  };

  const percent = Math.round(view.progress * 100);
  const status = dict.news.status
    .replace("{current}", String(view.current + 1))
    .replace("{total}", String(carouselItems.length));

  return (
    <div className={styles["news-carousel"]}>
      {/* カード一覧 */}
      <div
        className={styles["viewport"]}
        role="region"
        aria-roledescription={dict.news.carouselRole}
        aria-label={dict.news.carouselLabel}
      >
        <button
          className={`${arrowButton} desktop:left-[1.35vw]`}
          type="button"
          onClick={() => moveByCard(-1, cardsPerClick)}
          disabled={view.atStart}
          aria-label={dict.news.previous}
          aria-controls="news-track"
        >
          <MdOutlineKeyboardArrowLeft className="h-[2.3vw] w-[2.3vw] flex-none" aria-hidden="true" />
        </button>
        <button
          className={`${arrowButton} desktop:right-[1.35vw]`}
          type="button"
          onClick={() => moveByCard(1, cardsPerClick)}
          disabled={view.atEnd}
          aria-label={dict.news.next}
          aria-controls="news-track"
        >
          <MdOutlineKeyboardArrowRight className="h-[2.3vw] w-[2.3vw] flex-none" aria-hidden="true" />
        </button>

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
          onPointerDown={releaseRequested}
          onWheel={releaseRequested}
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
                {/* カード全体が記事詳細へのリンク */}
                <Link
                  className={styles["shell"]}
                  href={localePath(locale, `/eclipse/news/${item.slug}`)}
                  aria-label={dict.news.viewMore.replace("{title}", text.title)}
                >
                  {item.image && (
                    <div className={styles["art"]}>
                      <Image
                        src={item.image}
                        alt={text.imageAlt ?? ""}
                        fill
                        sizes="(min-width: 761px) 16vw, 51vw"
                      />
                    </div>
                  )}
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
                      <MdOutlineKeyboardArrowRight className="absolute top-1/2 -right-[1.01vw] h-[3.07vw] w-[3.07vw] flex-none -translate-y-1/2 desktop:-right-[.31vw] desktop:h-[.94vw] desktop:w-[.94vw]" />
                    </span>
                    <span>VIEW MORE</span>
                    <span className={styles["tail"]}></span>
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>

      {/* 飾りの斜線とスクロールバー */}
      <div className={styles["footer"]}>
        {/* 斜線4本。before で1本描き、残りは影で等間隔に複製する */}
        <div
          className="absolute bottom-0 left-[6.67vw] h-[2.05vw] w-[8.21vw] before:block before:h-full before:w-[1.28vw] before:-skew-x-[34deg] before:bg-black before:shadow-[2.31vw_0_var(--color-black),4.62vw_0_var(--color-black),6.93vw_0_var(--color-black)]
            desktop:left-[1.93vw] desktop:h-[.63vw] desktop:w-[2.4vw] desktop:before:w-[.36vw] desktop:before:shadow-[.68vw_0_var(--color-black),1.36vw_0_var(--color-black),2.04vw_0_var(--color-black)]"
          aria-hidden="true"
        ></div>
        <div
          ref={scrollbarRef}
          className={styles["scrollbar"]}
          style={{ "--ratio": view.ratio, "--progress": view.progress } as CSSProperties}
          role="scrollbar"
          tabIndex={0}
          data-dragging={dragging}
          onPointerDown={handleScrollbarPointerDown}
          onPointerMove={handleScrollbarPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onLostPointerCapture={finishDrag}
          onKeyDown={handleScrollbarKeyDown}
          aria-label={dict.news.scrollbarLabel}
          aria-controls="news-track"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-valuetext={`${percent}%, ${status}`}
          aria-disabled={view.atStart && view.atEnd}
        >
          <span className={styles["rail"]} aria-hidden="true"></span>
          <span ref={thumbRef} className={styles["thumb"]} aria-hidden="true">
            <span className={styles["grip"]}></span>
          </span>
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">{status}</p>
    </div>
  );
}
