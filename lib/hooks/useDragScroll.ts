// 横スクロールする要素を、マウスのドラッグでも動かせるようにするフック。離したあとは慣性で少し流れる
// 返ってくる props を、横スクロールする要素にそのまま渡して使う

"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { clamp } from "@/lib/utils/number";
import { maxScroll } from "@/lib/utils/scroll";

// マウスでドラッグしている間だけ持つ情報
type Drag = {
  pointerId: number;
  startX: number;    // 押した時点のポインターの横位置
  startLeft: number; // 押した時点のスクロール位置
  moved: boolean;    // クリックではなくドラッグと見なす距離まで動いたか
  lastX: number;     // 直前に受け取ったポインターの横位置
  lastTime: number;  // そのときの時刻（ミリ秒）
  velocity: number;  // スクロールの速さ（px/ミリ秒）。右へ進む向きが正
};

// ドラッグと見なす移動距離（px）。これより小さい動きはクリックとして扱う
const dragThreshold = 5;

// ドラッグを離したあとの慣性スクロールの設定
const glide = {
  decay: 325,      // 速さが約3分の1に落ちるまでの時間（ミリ秒）。大きいほど長く流れる
  minSpeed: 0.02,  // これより遅くなったら止める（px/ミリ秒）
  startSpeed: 0.1, // 離した時点でこれより遅ければ、流さずその場で止める（px/ミリ秒）
  pause: 50,       // 離す直前にこの時間（ミリ秒）以上止まっていたら、流さない
};

export default function useDragScroll({ onStart }: {
  onStart?: () => void; // 要素を押した直後に呼ぶ。タッチやマウスの種類を問わない
} = {}) {
  const drag = useRef<Drag | null>(null);
  const dragged = useRef(false); // 直前の操作がドラッグだったか。直後のクリックを無効にするために使う
  const glideFrame = useRef(0);  // 慣性スクロール中のアニメーションの番号
  const [dragging, setDragging] = useState(false);

  // 慣性スクロールを止める。別の方法でスクロールさせる前に呼ぶ
  const stop = useCallback(() => {
    cancelAnimationFrame(glideFrame.current);
  }, []);

  // 画面から外れるときに、慣性スクロールを止める
  useEffect(() => stop, [stop]);

  // ドラッグを離したときの速さを引き継ぎ、少しずつ減速しながら止まるまでスクロールする
  const startGlide = (target: HTMLElement, velocity: number) => {
    let speed = velocity;
    let position = target.scrollLeft;
    let previous = performance.now();
    const step = (now: number) => {
      const elapsed = now - previous;
      const maximum = maxScroll(target);
      previous = now;
      position = clamp(position + speed * elapsed, 0, maximum);
      speed *= Math.exp(-elapsed / glide.decay);
      target.scrollLeft = position;

      // 十分遅くなるか、端に着いたら終える
      if (Math.abs(speed) < glide.minSpeed || position <= 0 || position >= maximum) return;
      glideFrame.current = requestAnimationFrame(step);
    };
    glideFrame.current = requestAnimationFrame(step);
  };

  // マウスの左ボタンを押したら、ドラッグの起点を覚える。タッチはブラウザ標準のスクロールに任せる
  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    stop();
    onStart?.();
    dragged.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startLeft: event.currentTarget.scrollLeft,
      moved: false,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
    };
  };

  const finishDrag = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current;
    if (state?.pointerId !== event.pointerId) return;

    dragged.current = state.moved;
    drag.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    // 勢いよく離したときだけ慣性で流す。動きを減らす設定のときは流さない
    const flicked = state.moved
      && event.timeStamp - state.lastTime < glide.pause
      && Math.abs(state.velocity) > glide.startSpeed;
    if (flicked && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      startGlide(event.currentTarget, state.velocity);
    }
  };

  // 押したまま動かした分だけスクロールする
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current;
    if (state?.pointerId !== event.pointerId) return;
    // 要素の外でボタンを離したときは、離したことが伝わらないのでここで終える
    if (event.buttons === 0) {
      finishDrag(event);
      return;
    }

    // 直近の動きから速さを測る。1回ごとのばらつきをならすため、前の値と混ぜる
    const elapsed = event.timeStamp - state.lastTime;
    if (elapsed > 0) {
      state.velocity = .8 * (state.lastX - event.clientX) / elapsed + .2 * state.velocity;
      state.lastX = event.clientX;
      state.lastTime = event.timeStamp;
    }

    const distance = event.clientX - state.startX;
    if (!state.moved) {
      if (Math.abs(distance) < dragThreshold) return;
      // ここからドラッグ。要素の外へ出ても動きを受け取り続ける
      state.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    event.currentTarget.scrollLeft = state.startLeft - distance;
  };

  // ドラッグの終わりに出るクリックでは、中のリンクやボタンを反応させない
  const handleClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (!dragged.current) return;

    dragged.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return {
    stop,
    // 横スクロールする要素に渡す属性。data-dragging はドラッグ中だけ true になり、見た目の切り替えに使える
    props: {
      "data-dragging": dragging,
      // カーソルを掴む手の形にする。ドラッグ中は握った形に変え、文字が選択されないようにする
      style: {
        cursor: dragging ? "grabbing" : "grab",
        userSelect: dragging ? "none" : undefined,
      } satisfies CSSProperties,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
      onLostPointerCapture: finishDrag,
      onClickCapture: handleClickCapture,
      // リンクや画像をつかんで持ち出す、ブラウザ標準のドラッグを止める
      onDragStart: (event: MouseEvent<HTMLElement>) => event.preventDefault(),
    },
  };
}
