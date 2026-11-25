// スクロールして要素が画面の中央付近に入ったら true を返すフック

"use client";

import { useEffect, useState, type RefObject } from "react";
import { isSectionJumping } from "@/lib/utils/scroll";

// 「中央付近」とみなす範囲。画面の上端と下端から、それぞれ何 % を除くか
const excludeFromTop = 10;
const excludeFromBottom = 25;

export default function useReveal(ref: RefObject<HTMLElement | null>) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      // ジャンプで通過・到着した要素は、動かさず表示済みにする
      if (isSectionJumping()) element.dataset.revealWithoutMotion = "true";
      setRevealed(true);
      observer.disconnect();
    }, { rootMargin: `-${excludeFromTop}% 0px -${excludeFromBottom}% 0px` });

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref]);

  // 動かさず表示した状態が描画されたら、ホバーなどの通常の動きを戻す
  useEffect(() => {
    const element = ref.current;
    if (!revealed || !element?.dataset.revealWithoutMotion) return;

    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        delete element.dataset.revealWithoutMotion;
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [revealed, ref]);

  return revealed;
}
