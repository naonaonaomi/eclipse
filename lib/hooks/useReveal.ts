// スクロールして要素が画面の中央付近に入ったら true を返すフック
// watchId を渡すと、その id の要素が入ったときに true を返す

"use client";

import { useEffect, useState, type RefObject } from "react";

// 中央付近とみなす範囲。画面の上下の端から除く割合（%）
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
