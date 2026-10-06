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

// 1始まりの番号を「01」のような2桁にする
function twoDigits(index: number) {
  return String(index + 1).padStart(2, "0");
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

  // 今のスクロール位置を読み取り、番号・つまみ・矢印の状態へ反映する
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

  // カード1枚分だけ前後へ動かす。連打しても、向かっている途中の位置を起点に次へ進む
  const moveByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    const maximum = maxScroll(track);
    const origin = requested.current ?? track.scrollLeft;
    const starts = cardStarts(track);
    const target = direction > 0
      ? starts.find((start) => start > origin + 1) ?? maximum
      : starts.findLast((start) => start < origin - 1) ?? 0;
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
    <div className={styles["carousel"]}>
      {/* カード一覧 */}
      <div
        className={styles["viewport"]}
        role="region"
        aria-roledescription={dict.news.carouselRole}
        aria-label={dict.news.carouselLabel}
      >
        <button
          className={`${styles["arrow"]} ${styles["previous"]}`}
          type="button"
          onClick={() => moveByCard(-1)}
          disabled={view.atStart}
          aria-label={dict.news.previous}
          aria-controls="news-track"
        >
          <MdOutlineKeyboardArrowLeft className="h-[2.3vw] w-[2.3vw] flex-none" aria-hidden="true" />
        </button>
        <button
          className={`${styles["arrow"]} ${styles["next"]}`}
          type="button"
          onClick={() => moveByCard(1)}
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
                <div className={styles["shell"]}>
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
                  <time className={styles["date"]} dateTime={item.dateTime}>
                    <span>{item.dateTime.slice(0, 4)}</span>
                    <strong>{item.dateTime.slice(5).replace("-", ".")}</strong>
                  </time>
                  <div className={styles["content"]}>
                    <span className={styles["category"]}>{item.category}</span>
                    <h3>{text.title}</h3>
                    <p>{text.body}</p>
                  </div>
                  <Link
                    className={styles["view-more"]}
                    href={localePath(locale, `/eclipse/news/${item.slug}`)}
                    aria-label={dict.news.viewMore.replace("{title}", text.title)}
                  >
                    <span className={styles["line"]} aria-hidden="true">
                      <MdOutlineKeyboardArrowRight className="absolute top-1/2 -right-[1.01vw] h-[3.07vw] w-[3.07vw] flex-none -translate-y-1/2 desktop:-right-[.31vw] desktop:h-[.94vw] desktop:w-[.94vw]" />
                    </span>
                    <span>VIEW MORE</span>
                    <span className={styles["tail"]} aria-hidden="true"></span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 現在位置とスクロールバー */}
      <div className={styles["footer"]}>
        <div className={styles["indicator"]}>
          <span className={styles["slashes"]} aria-hidden="true"></span>
          <span>/ <b>{twoDigits(view.current)}</b></span>
          <span className={styles["indicator-rule"]} aria-hidden="true"></span>
        </div>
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
