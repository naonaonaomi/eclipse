// 開いている一覧などを、外側のクリックと Escape キーで閉じるためのフック
// ref には、クリックしても閉じない範囲（開くボタンと一覧を含む要素）を渡す

"use client";

import { useEffect, type RefObject } from "react";

export default function useDismiss(ref: RefObject<HTMLElement | null>, active: boolean, onDismiss: () => void) {
  useEffect(() => {
    if (!active) return;

    const dismissOnOutsideClick = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) onDismiss();
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDismiss();
    };

    document.addEventListener("pointerdown", dismissOnOutsideClick);
    document.addEventListener("keydown", dismissOnEscape);

    return () => {
      document.removeEventListener("pointerdown", dismissOnOutsideClick);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [ref, active, onDismiss]);
}
