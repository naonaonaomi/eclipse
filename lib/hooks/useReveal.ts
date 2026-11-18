// スクロールして要素が画面の中央付近に入ったら true を返すフック。登場アニメーションのきっかけに使う
// 下からでも上からでも、入ったときに true になる。一度 true になったら戻らない

"use client";

import { useEffect, useState, type RefObject } from "react";

// 「中央付近」とみなす範囲。画面の上端と下端から、それぞれ何 % を除くか
const excludeFromTop = 10;
const excludeFromBottom = 35;

export default function useReveal(ref: RefObject<HTMLElement | null>) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      setRevealed(true);
      observer.disconnect();
    }, { rootMargin: `-${excludeFromTop}% 0px -${excludeFromBottom}% 0px` });

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref]);

  return revealed;
}
