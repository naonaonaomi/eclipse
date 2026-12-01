// 登場人物を紹介するCHARACTERSセクション

"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { MdOutlinePerson } from "react-icons/md";
import SectionTitle from "@/components/eclipse/common/SectionTitle";
import { characters as characterList, factions, unaffiliatedColor, type CharacterArt } from "@/lib/constants/eclipse-characters";
import useReveal from "@/lib/hooks/useReveal";
import useSwipe from "@/lib/hooks/useSwipe";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import styles from "./Characters.module.css";

// 人物。名前を名と姓に分ける
const characters = characterList.map((item) => {
  const [firstName, lastName] = item.name.split(" ");

  return { ...item, firstName, lastName };
});

// 流れる文字を帯の半分に並べる回数
const ghostRepeat = 4;

// 流れる文字の速さ。1秒に進む量を、文字の大きさの倍数で持つ
const ghostSpeed = .15;

// 列に並べる人数。選択中の人物の左と右。どこまで見せるかは CSS で画面幅ごとに決める
const cardBack = 2;
const cardAhead = 3;

// 立ち絵の縦横比と顔の位置を CSS に渡す
function artVars(art: CharacterArt) {
  return {
    "--ratio": art.width / art.height,
    "--face-x": art.faceX,
    "--face-y": art.faceY,
    "--head": art.head,
  } as CSSProperties;
}

// 左右の2枚目を内へ寄せる向き。右の2枚目は -1、左の2枚目は 1、ほかは 0
function leanOf(slot: number) {
  return Math.abs(slot) === 2 ? -Math.sign(slot) : 0;
}

// 立ち絵のどちら側にいるか。右は 1、左は -1。立ち絵の位置（0）では fallback の側を使う
function sideOf(slot: number, fallback: number) {
  return Math.sign(slot) || Math.sign(fallback);
}

// 列に並ぶ位置かを返す
function inRow(offset: number) {
  return offset >= -cardBack && offset <= cardAhead;
}

// 選択中の人物から数えた位置。次は 1、前は -1
function offsetFrom(current: number, index: number) {
  const count = characters.length;
  const ahead = (index - current + count) % count;

  return ahead > cardAhead ? ahead - count : ahead;
}

export default function Characters({ dict }: {
  dict: Pick<Dictionary, "characters">;
}) {
  const [current, setCurrent] = useState(0);             // 選択中の人物
  const [previous, setPrevious] = useState(0);           // 直前の人物
  const [moves, setMoves] = useState(0);                 // 切り替えた回数
  const [direction, setDirection] = useState<1 | -1>(1); // 切り替えた向き
  const character = characters[current];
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

  // 人物を選ぶ
  const select = (index: number) => {
    if (index === current) return;

    setDirection(offsetFrom(current, index) > 0 ? 1 : -1);
    setPrevious(current);
    setMoves(moves + 1);
    setCurrent(index);
  };

  // 前後の人物へ送る
  const step = (move: 1 | -1) => {
    setDirection(move);
    setPrevious(current);
    setMoves(moves + 1);
    setCurrent((current + move + characters.length) % characters.length);
  };

  // 回ってきたカードに付ける動きの名前
  const enterName = moves % 2 === 0 ? "a" : "b";

  // スワイプで前後の人物へ送る
  const swipe = useSwipe({ onSwipe: step });

  // 紹介の文字の上でも、指のスワイプなら送る。マウスのドラッグでは送らない
  const textSwipe = useSwipe({ onSwipe: step });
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

            {/* 組織の色の板 */}
            <span
              className={styles["slab"]}
              aria-hidden="true"
            />

            {/* ほかの人物のカード */}
            <ul className={styles["cards"]}>
              {characters.map((item, index) => {
                const offset = offsetFrom(current, index);
                const moved = offsetFrom(previous, current); // 送った枚数
                const before = offsetFrom(previous, index);  // 送る前の位置
                const visible = offset !== 0 && inRow(offset);

                // 隣へずれるだけのカードか。違えば列の端を回り込ませる
                // 立ち絵の位置から出てくるカードも、出る側の板の脇から滑り出させる
                const slides = before - moved === offset && inRow(before) && before !== 0;

                // カードを置く位置
                const slot = inRow(offset) ? offset : before - moved < 0 ? -cardBack - 1 : cardAhead + 1;

                return (
                  <li
                    key={item.slug}
                    style={{
                      "--slot": slot,
                      "--side": sideOf(slot, before),
                      "--lean": leanOf(slot),
                      "--from": offset + moved,
                      "--from-side": sideOf(offset + moved, offset),
                      "--was": before,
                      "--was-side": sideOf(before, offset),
                      "--was-lean": leanOf(before),
                      "--gone": before - moved,
                      "--gone-side": sideOf(before - moved, before),
                    } as CSSProperties}
                    data-slot={visible ? offset : "none"}
                    data-enter={visible && !slides ? enterName : "none"}
                  >
                    <button
                      className={styles["card"]}
                      type="button"
                      onClick={() => select(index)}
                      aria-label={item.name}
                      aria-controls="character-detail"
                      tabIndex={visible ? 0 : -1}
                      data-pick
                    >
                      {/* 上半身 */}
                      {item.art ? (
                        <Image
                          src={item.art.src}
                          alt=""
                          width={item.art.width}
                          height={item.art.height}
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
                );
              })}
            </ul>

            {/* 立ち絵 */}
            <div className={styles["figures"]}>
              {characters.map((item, index) => (item.art ? (
                <Image
                  key={item.slug}
                  src={item.art.src}
                  alt={index === current ? item.name : ""}
                  width={item.art.width}
                  height={item.art.height}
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
                      width={item.art.width}
                      height={item.art.height}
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
      </div>
    </section>
  );
}
