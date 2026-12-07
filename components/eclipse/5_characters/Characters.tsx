// 登場人物を紹介するCHARACTERSセクション

"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { MdOutlinePerson } from "react-icons/md";
import ImageViewer, { ImageViewerButton } from "@/components/eclipse/common/ImageViewer";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import { artSize, characters as characterList, factions, unaffiliatedColor, type CharacterArt } from "@/lib/constants/eclipse-characters";
import useReveal from "@/lib/hooks/useReveal";
import useSwipe from "@/lib/hooks/useSwipe";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { clamp } from "@/lib/utils/number";
import styles from "./Characters.module.css";

// 人物。名前を名と姓に分ける
const characters = characterList.map((item) => {
  const [firstName, lastName] = item.name.split(" ");

  return { ...item, firstName, lastName };
});

// ビューアーで拡大する立ち絵。立ち絵がない人物は飛ばす
const viewerImages = characters.flatMap((item) => (
  item.art ? [{ slug: item.slug, src: item.art.src, alt: item.name, title: item.name }] : []
));

// 流れる文字を帯の半分に並べる回数
const ghostRepeat = 4;

// 流れる文字の速さ（文字の大きさの倍数／秒）
const ghostSpeed = .15;

// PCの画面幅
const wideQuery = "(min-width: 761px)";

// カードを見せる列の範囲。0 が立ち絵の位置、1 が右隣
const narrowRow = { back: -2, ahead: 2 };
const wideRow = { back: -1, ahead: 3 };

// 列の範囲
type Row = typeof narrowRow;

// カードが列の端から反対の端へ回り込む位置
const wrapStart = narrowRow.back - .5;

// カードの動き。残りの距離が半分になる時間（ms）と、速さの上限（枚／秒）
const cardHalfLife = 50;
const cardMaxSpeed = 12;

// 立ち絵の縦横比と顔の位置を CSS に渡す
function artVars(art: CharacterArt) {
  return {
    "--ratio": artSize.width / artSize.height,
    "--face-x": art.faceX,
    "--face-y": art.faceY,
    "--head": art.head,
  } as CSSProperties;
}

// 人数で割った余り。負の数でも 0 以上にする
function wrapIndex(value: number) {
  const count = characters.length;

  return ((value % count) + count) % count;
}

// 選択中の人物から数えた位置。次は 1、前は -1
function offsetFrom(current: number, index: number) {
  const ahead = wrapIndex(index - current);

  return ahead > wideRow.ahead ? ahead - characters.length : ahead;
}

// 列の位置 x にカードを置く。端と立ち絵の位置へ近づくほど薄くする
function placeCard(card: HTMLElement, x: number, row: Row) {
  const edge = Math.min(x - row.back, row.ahead - x) * 2 + 1;
  const opacity = clamp(Math.min(edge, Math.abs(x)), 0, 1);

  card.style.setProperty("--x", String(x));
  card.style.setProperty("--side", String(clamp(x * 4, -1, 1)));
  card.style.setProperty("--lean", String(clamp(-x - 1, 0, 1) - clamp(x - 1, 0, 1)));
  card.style.opacity = String(opacity);
  card.style.visibility = opacity > 0 ? "visible" : "hidden";
}

export default function Characters({ dict }: {
  dict: Pick<Dictionary, "characters" | "common">;
}) {
  const [current, setCurrent] = useState(0);             // 選択中の人物
  const [direction, setDirection] = useState<1 | -1>(1); // 切り替えた向き
  const character = characters[current];
  const viewerIndex = viewerImages.findIndex((image) => image.slug === character.slug);
  const faction = character.faction ? factions[character.faction] : undefined;
  const messages = dict.characters.items[character.slug];

  // 画面に入ったら登場させる
  const bodyRef = useRef<HTMLDivElement>(null);
  const shown = useReveal(bodyRef);

  // 流れる文字の速さを、帯の長さによらずそろえる
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const pace = () => {
      stageRef.current?.querySelectorAll<HTMLElement>("[data-marquee]").forEach((strip) => {
        const lap = strip.scrollWidth / 2 / parseFloat(getComputedStyle(strip).fontSize);

        strip.style.animationDuration = `${lap / ghostSpeed}s`;
      });
    };

    pace();
    // 書体の読み込み後に測り直す
    document.fonts.ready.then(pace);
  }, [current]);

  // カードの列。位置は送った枚数の合計で、target へ向けて position を動かす
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const target = useRef(0);
  const position = useRef(0);
  const frame = useRef(0);
  const row = useRef(narrowRow);

  // いまの位置に合わせて全部のカードを置く
  const placeCards = useCallback(() => {
    cardRefs.current.forEach((card, index) => {
      if (!card) return;

      const x = wrapIndex(index - position.current - wrapStart) + wrapStart;
      placeCard(card, x, row.current);
    });
  }, []);

  // 最初に並べ、PCとスマホが切り替わったら並べ直す
  useEffect(() => {
    const query = window.matchMedia(wideQuery);
    const fit = () => {
      row.current = query.matches ? wideRow : narrowRow;
      placeCards();
    };

    fit();
    query.addEventListener("change", fit);

    return () => {
      query.removeEventListener("change", fit);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [placeCards]);

  // カードを target まで動かす。途中で target が変わってもいまの位置から続ける
  const glide = () => {
    if (frame.current) return;

    let last: number | null = null;
    const tick = (now: number) => {
      const elapsed = last === null ? 0 : now - last;
      const left = target.current - position.current;
      const eased = left * (1 - .5 ** (elapsed / cardHalfLife));
      const limit = cardMaxSpeed * elapsed / 1000;
      last = now;

      position.current += clamp(eased, -limit, limit);
      if (Math.abs(target.current - position.current) < .001) position.current = target.current;
      placeCards();

      frame.current = position.current === target.current ? 0 : requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
  };

  // 列を move 枚ぶん送る。次へは正、前へは負
  const shift = (move: number) => {
    if (move === 0) return;

    target.current += move;
    setCurrent(wrapIndex(target.current));
    setDirection(move > 0 ? 1 : -1);

    // 動きを減らす設定のときは即座に動かす
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      position.current = target.current;
      placeCards();
      return;
    }

    glide();
  };

  // 人物を選ぶ
  const select = (index: number) => shift(offsetFrom(wrapIndex(target.current), index));

  // スワイプで前後の人物へ送る
  const swipe = useSwipe({ onSwipe: shift });

  // 紹介の文字の上は、指のスワイプだけで送る
  const textSwipe = useSwipe({ onSwipe: shift });
  const handleTextPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") textSwipe.props.onPointerDown(event);
  };

  return (
    <section
      className={`relative pt-[15.38vw] pb-[33.33vw] leading-[normal] text-white desktop:pt-[6.25vw] desktop:pb-[13.54vw] ${styles["characters"]}`}
      id="characters"
      aria-labelledby="characters-heading"
      data-shown={shown}
    >
      {/* 見出し */}
      <SectionTitle
        id="characters-heading"
        title="CHARACTERS"
        width={{ mobile: "89.24vw", desktop: "36.26vw" }}
        compact
        onDark
      />

      <div
        ref={bodyRef}
        className={styles["body"]}
      >
        {/* 立ち絵のビューアー */}
        <ImageViewer
          images={viewerImages}
          labels={dict.common.imageViewer}
          ratio={artSize.width / artSize.height}
          sizes="(min-width: 761px) 30vw, 92vw"
        >
          {/* 人物のパネル */}
          <div className={styles["panel"]}>
            {/* 立ち絵の舞台 */}
            <div
              ref={stageRef}
              className={styles["stage"]}
              data-direction={direction}
              {...swipe.props}
              style={{ ...swipe.props.style, "--faction": faction?.color ?? unaffiliatedColor } as CSSProperties}
            >
              {/* 流れる名前 */}
              <div
                key={character.slug}
                className={`font-eclipse-title ${styles["ghost"]}`}
                aria-hidden="true"
              >
                <p data-marquee>
                  {Array.from({ length: ghostRepeat * 2 }, (_, index) => (
                    <span key={index}>{character.name}</span>
                  ))}
                </p>
              </div>

              {/* 流れる組織名 */}
              <div
                key={`filled-${character.slug}`}
                className={`font-eclipse-title ${styles["ghost"]}`}
                data-filled="true"
                aria-hidden="true"
              >
                <p data-marquee>
                  {Array.from({ length: ghostRepeat * 2 }, (_, index) => (
                    <span key={index}>{character.banner ?? faction?.fullName}</span>
                  ))}
                </p>
              </div>

              {/* 組織の色の板。立ち絵がある人物では、押すと立ち絵を拡大する */}
              {viewerIndex >= 0 ? (
                <ImageViewerButton
                  index={viewerIndex}
                  className={styles["slab"]}
                />
              ) : (
                <span
                  className={styles["slab"]}
                  aria-hidden="true"
                />
              )}

              {/* ほかの人物のカード */}
              <ul className={styles["cards"]}>
                {characters.map((item, index) => (
                  <li
                    key={item.slug}
                    ref={(card) => {
                      cardRefs.current[index] = card;
                    }}
                  >
                    <button
                      className={styles["card"]}
                      type="button"
                      onClick={() => select(index)}
                      aria-label={item.name}
                      aria-controls="character-detail"
                      data-pick
                    >
                      {/* 上半身 */}
                      {item.art ? (
                        <Image
                          src={item.art.src}
                          alt=""
                          width={artSize.width}
                          height={artSize.height}
                          sizes="(min-width: 761px) 20vw, 50vw"
                          className={styles["card-art"]}
                          style={artVars(item.art)}
                          draggable={false}
                        />
                      ) : (
                        <MdOutlinePerson
                          className={styles["card-icon"]}
                          aria-hidden="true"
                        />
                      )}

                      {/* 姓 */}
                      <span className={`font-eclipse-display ${styles["card-label"]}`}>{item.lastName}</span>
                    </button>
                  </li>
                ))}
              </ul>

              {/* 立ち絵 */}
              <div className={styles["figures"]}>
                {characters.map((item, index) => (item.art ? (
                  <Image
                    key={item.slug}
                    src={item.art.src}
                    alt={index === current ? item.name : ""}
                    width={artSize.width}
                    height={artSize.height}
                    sizes="(min-width: 761px) 26vw, 62vw"
                    className={styles["figure"]}
                    style={artVars(item.art)}
                    data-active={index === current}
                    draggable={false}
                  />
                ) : (
                  // 仮の枠
                  <div
                    key={item.slug}
                    className={styles["blank"]}
                    data-active={index === current}
                  >
                    <MdOutlinePerson
                      className="h-[20.51vw] w-[20.51vw] flex-none desktop:h-[6.25vw] desktop:w-[6.25vw]"
                      aria-hidden="true"
                    />
                    <p className="font-eclipse-display">NO IMAGE</p>
                    <p>{dict.characters.noArt}</p>
                  </div>
                )))}
              </div>
            </div>

            {/* 人物の紹介 */}
            <div
              className="contents"
              id="character-detail"
              aria-live="polite"
              {...textSwipe.props}
              style={undefined}
              onPointerDown={handleTextPointerDown}
            >
              {/* プレイアブルの札 */}
              {character.playable && (
                <div
                  key={`meta-${character.slug}`}
                  className={styles["meta"]}
                >
                  <p className={`font-eclipse-display ${styles["tag"]}`}>
                    <span>PLAYABLE</span>
                  </p>
                </div>
              )}

              {/* ロゴと名前 */}
              <div
                key={`head-${character.slug}`}
                className={styles["head"]}
              >
                {faction && (
                  <div
                    className={styles["logo"]}
                    style={{ "--tint": faction.color } as CSSProperties}
                  >
                    <Image
                      src={faction.logo}
                      alt={faction.name}
                      fill
                      sizes="(min-width: 761px) 8vw, 21vw"
                      className="object-contain"
                    />
                  </div>
                )}

                <div>
                  <h3 className={`font-eclipse-display ${styles["name"]}`}>
                    <span>{character.firstName}</span>
                    <span>{character.lastName}</span>
                  </h3>

                  {/* 名前の読み */}
                  {messages.reading && <p className={styles["reading"]}>{messages.reading}</p>}
                </div>
              </div>

              {/* 紹介文 */}
              <div
                key={`foot-${character.slug}`}
                className={styles["foot"]}
              >
                <p className={styles["text"]}>{messages.text}</p>
              </div>
            </div>

            {/* 人物を選ぶアイコン */}
            <ul
              className={styles["icons"]}
              aria-label={dict.characters.iconsLabel}
            >
              {characters.map((item, index) => (
                <li key={item.slug}>
                  <button
                    className={styles["icon"]}
                    type="button"
                    onClick={() => select(index)}
                    aria-label={item.name}
                    aria-pressed={index === current}
                    aria-controls="character-detail"
                    style={{ "--tint": item.faction ? factions[item.faction].color : unaffiliatedColor } as CSSProperties}
                    data-icon
                  >
                    {/* 顔 */}
                    {item.art ? (
                      <Image
                        src={item.art.src}
                        alt=""
                        width={artSize.width}
                        height={artSize.height}
                        sizes="(min-width: 761px) 11vw, 32vw"
                        className={styles["icon-face"]}
                        style={artVars(item.art)}
                        draggable={false}
                      />
                    ) : (
                      <MdOutlinePerson
                        className="h-[7.18vw] w-[7.18vw] flex-none desktop:h-[2.4vw] desktop:w-[2.4vw]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </ImageViewer>
      </div>
    </section>
  );
}
