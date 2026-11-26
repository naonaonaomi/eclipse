// スクロールして要素が画面の中央付近に入ったら true を返すフック
// watchId を渡すと、その id の要素が入ったときに true を返す。別の要素と同時に動かすときに使う

"use client";

import { useEffect, useState, type RefObject } from "react";

// 「中央付近」とみなす範囲。画面の上端と下端から、それぞれ何 % を除くか
const excludeFromTop = 10;
const excludeFromBottom = 25;

export default function useReveal(ref: RefObject<HTMLElement | null>, watchId?: string) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = watchId ? document.getElementById(watchId) : ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      setRevealed(true);
      observer.disconnect();
    }, { rootMargin: `-${excludeFromTop}% 0px -${excludeFromBottom}% 0px` });

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, watchId]);

  return revealed;
}
