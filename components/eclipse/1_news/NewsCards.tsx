// NEWSセクションの見出しとカード一覧。カテゴリで絞り込め、矢印ボタン・キーボード・下部のスクロールバーで横に動かせる

"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md";
import ScrollBar from "@/components/eclipse/common/ScrollBar";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import { newsCategoryAccents, newsItems, type NewsCategory } from "@/lib/constants/eclipse-news";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./NewsCards.module.css";

// スクロール位置から決まる表示状態
type View = {
  current: number;  // 左端にいちばん近いカードの番号（0始まり）
  atStart: boolean; // 先頭までスクロールしているか
  atEnd: boolean;   // 末尾までスクロールしているか
};

// カードとして並べる記事の件数
const carouselNewsCount = 45;

// 絞り込みの選択肢。ALL は絞り込まずに全カテゴリを出す
const allCategories = "ALL";
const filterOptions = [allCategories, ...Object.keys(newsCategoryAccents) as NewsCategory[]] as const;

// 絞り込みで選択中のボタンの色。背景はカテゴリのアクセント色で、ALL はライム。紫地のときは文字を白にする
// Tailwind がクラス名を拾えるよう、色ごとに完成したクラスを持つ
const pressedClasses = { lime: "aria-pressed:bg-lime", purple: "aria-pressed:bg-purple aria-pressed:text-white" } as const;

function filterPressedColor(name: (typeof filterOptions)[number]) {
  return pressedClasses[name === allCategories ? "lime" : newsCategoryAccents[name]];
}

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

export default function NewsCards({ dict, images }: {
  dict: Pick<Dictionary, "news">;
  images: Record<string, string>; // 画像のファイル名（news-1 など）と、その画像のパス
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const requested = useRef<number | null>(null); // 矢印で向かっている途中のスクロール位置
  const frame = useRef(0);
  const [view, setView] = useState<View>({ current: 0, atStart: true, atEnd: false });
  const [category, setCategory] = useState<NewsCategory | typeof allCategories>(allCategories);

  // カードとして並べる記事。選んだカテゴリの中から、新しい順に carouselNewsCount 件まで
  const carouselItems = newsItems
    .filter((item) => category === allCategories || item.category === category)
    .slice(0, carouselNewsCount);

  // 今のスクロール位置を読み取り、矢印・読み上げ用の状態へ反映する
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

  // カテゴリを切り替えたら先頭へ戻し、並べ直したカードに合わせて状態を取り直す
  useEffect(() => {
    requested.current = null;
    trackRef.current?.scrollTo({ left: 0, behavior: "instant" });
    updateView();
  }, [category, updateView]);

  // 指定した位置へなめらかにスクロールする。動きを減らす設定のときは即座に動かす
  const scrollToPosition = (position: number) => {
    const track = trackRef.current;
    if (!track) return;

    const left = clamp(position, 0, maxScroll(track));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requested.current = left;
    track.scrollTo({ left, behavior: reduceMotion ? "instant" : "smooth" });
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

  const status = dict.news.status
    .replace("{current}", String(view.current + 1))
    .replace("{total}", String(carouselItems.length));

  return (
    <>
      {/* 見出しと、カテゴリの絞り込み */}
      <SectionTitle
        id="news-heading"
        title="NEWS"
        width={{ mobile: "42.05vw", desktop: "13.13vw" }}
      >
        {/* スマホの絞り込み。プルダウンで選ぶ */}
        <label className="relative block desktop:hidden">
          <span className="sr-only">{dict.news.filterLabel}</span>
          <select
            className="h-[9.23vw] w-[30.77vw] cursor-pointer appearance-none rounded-none border-2 border-black bg-white/93 pr-[7.18vw] pl-[2.56vw] text-[3.59vw] font-bold tracking-[.26vw]"
            value={category}
            onChange={(event) => setCategory(event.target.value as typeof category)}
            aria-controls="news-track"
          >
            {filterOptions.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
          <MdOutlineKeyboardArrowDown
            className="pointer-events-none absolute top-1/2 right-[1.28vw] h-[5.13vw] w-[5.13vw] flex-none -translate-y-1/2"
            aria-hidden="true"
          />
        </label>

        {/* PCの絞り込み。文字を横に並べ、選択中のものだけ黒枠で囲んでカテゴリの色で塗る */}
        <div
          className="hidden gap-[.31vw] desktop:flex"
          role="group"
          aria-label={dict.news.filterLabel}
        >
          {filterOptions.map((name) => (
            <button
              key={name}
              className={`h-[2.5vw] cursor-pointer border-2 border-transparent px-[.83vw] text-[.73vw] font-bold tracking-[.05vw]
                transition duration-200 hover:border-black/30 aria-pressed:border-black ${filterPressedColor(name)}`}
              type="button"
              onClick={() => setCategory(name)}
              aria-pressed={category === name}
              aria-controls="news-track"
            >
              {name}
            </button>
          ))}
        </div>
      </SectionTitle>

      <div className={styles["news-cards"]}>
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
              const image = images[`news-${item.id}`];

              return (
                <article
                  key={item.slug}
                  className={styles["card"]}
                  data-accent={newsCategoryAccents[item.category]}
                >
                  {/* カード本体。記事詳細ページは作らないので、どこにも遷移しない */}
                  <div className={styles["shell"]}>
                    {image && (
                      <div className={styles["art"]}>
                        <Image
                          src={image}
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
                  </div>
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
            onScrub={releaseRequested}
            className={styles["scrollbar"]}
          />
        </div>

        <p className="sr-only" role="status" aria-live="polite">{status}</p>
      </div>
    </>
  );
}
