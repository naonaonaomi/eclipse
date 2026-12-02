// 要素の左右のドラッグ（スワイプ）の向きを知らせるフック

"use client";

import { useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";

// ドラッグしている間だけ持つ情報
type Drag = {
  pointerId: number;
  startX: number; // 押した時点のポインターの横位置
  moved: boolean; // ドラッグと見なす距離まで動いたか
};

// ドラッグと見なす移動距離（px）
const dragThreshold = 5;

// 切り替えと見なす移動距離（px）
const swipeDistance = 30;

export default function useSwipe({ onSwipe }: {
  onSwipe: (direction: 1 | -1) => void; // 左へ動かすと 1（次へ）、右へ動かすと -1（前へ）で呼ぶ
}) {
  const drag = useRef<Drag | null>(null);
  const dragged = useRef(false); // 直前の操作がドラッグだったか
  const [dragging, setDragging] = useState(false);

  // 左ボタンか指で押したら、ドラッグの起点を覚える
  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    dragged.current = false;
    if (event.button !== 0) return;

    drag.current = { pointerId: event.pointerId, startX: event.clientX, moved: false };
  };

  // ドラッグを終える。十分動いていれば向きを知らせる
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

    // 途中で打ち切られた操作では切り替えない
    const distance = event.clientX - state.startX;
    if (event.type === "pointerup" && Math.abs(distance) >= swipeDistance) {
      onSwipe(distance < 0 ? 1 : -1);
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current;
    if (state?.pointerId !== event.pointerId || state.moved) return;
    // 要素の外でボタンを離していたら、ここで終える
    if (event.pointerType === "mouse" && event.buttons === 0) {
      drag.current = null;
      return;
    }
    if (Math.abs(event.clientX - state.startX) < dragThreshold) return;

    // ここからドラッグ。要素の外へ出ても受け取り続ける
    state.moved = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  // ドラッグ直後のクリックを無効にする
  const handleClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (!dragged.current) return;

    dragged.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return {
    // ドラッグさせる要素に渡す属性。data-dragging はドラッグ中だけ true
    props: {
      "data-dragging": dragging,
      style: {
        cursor: dragging ? "grabbing" : "grab",
        userSelect: dragging ? "none" : undefined,
        touchAction: "pan-y pinch-zoom",
      } satisfies CSSProperties,
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
      onLostPointerCapture: finishDrag,
      onClickCapture: handleClickCapture,
      // ブラウザ標準のドラッグを止める
      onDragStart: (event: MouseEvent<HTMLElement>) => event.preventDefault(),
    },
  };
}
