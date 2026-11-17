// 要素を左右にドラッグ（タッチではスワイプ）したとき、その向きを知らせるフック。画像などを前後へ切り替えるのに使う
// 返ってくる props を、ドラッグさせたい要素にそのまま渡して使う

"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";

// ドラッグしている間だけ持つ情報
type Drag = {
  pointerId: number;
  startX: number; // 押した時点のポインターの横位置
  moved: boolean; // クリックではなくドラッグと見なす距離まで動いたか
};

// ドラッグと見なす移動距離（px）。これより小さい動きはクリックとして扱う
const dragThreshold = 5;

// 切り替えと見なす移動距離（px）。離した時点でこれより短ければ、何もしない
const swipeDistance = 30;

export default function useSwipe({ onSwipe }: {
  onSwipe: (direction: 1 | -1) => void; // 左へ動かすと 1（次へ）、右へ動かすと -1（前へ）で呼ぶ
}) {
  const drag = useRef<Drag | null>(null);
  const dragged = useRef(false); // 直前の操作がドラッグだったか。直後のクリックを無効にするために使う
  const [dragging, setDragging] = useState(false);

  // 左ボタンか指で押したら、ドラッグの起点を覚える
  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    dragged.current = false;
    if (event.button !== 0) return;

    drag.current = { pointerId: event.pointerId, startX: event.clientX, moved: false };
  };

  // ドラッグを終える。離したときに十分動いていれば、その向きを知らせる
  const finishDrag = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current;
    if (state?.pointerId !== event.pointerId) return;
    if (event.type === "lostpointercapture" && event.target !== event.currentTarget) return;

    dragged.current = state.moved;
    drag.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    // 縦スクロールに切り替わったときなど、途中で打ち切られた操作では切り替えない
    const distance = event.clientX - state.startX;
    if (event.type === "pointerup" && Math.abs(distance) >= swipeDistance) {
      onSwipe(distance < 0 ? 1 : -1);
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current;
    if (state?.pointerId !== event.pointerId || state.moved) return;
    // 要素の外でボタンを離したときは、離したことが伝わらないのでここで終える
    if (event.pointerType === "mouse" && event.buttons === 0) {
      drag.current = null;
      return;
    }
    if (Math.abs(event.clientX - state.startX) < dragThreshold) return;

    // ここからドラッグ。要素の外へ出ても、離したことを受け取れるようにする
    state.moved = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  // ドラッグの終わりに出るクリックでは、中のリンクやボタンを反応させない
  const handleClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (!dragged.current) return;

    dragged.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return {
    // ドラッグさせたい要素に渡す属性。data-dragging はドラッグ中だけ true になり、見た目の切り替えに使える
    props: {
      "data-dragging": dragging,
      // カーソルを掴む手の形にする。タッチでは縦のスクロールだけをブラウザに任せ、横の動きをここで受け取る
      style: {
        cursor: dragging ? "grabbing" : "grab",
        userSelect: dragging ? "none" : undefined,
        touchAction: "pan-y",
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
