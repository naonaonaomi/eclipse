// スクロールを扱う共通の関数

// 横にスクロールできる最大の距離
export function maxScroll(target: HTMLElement) {
  return Math.max(0, target.scrollWidth - target.clientWidth);
}

// ページの先頭へ、決まった時間で戻る。ブラウザ任せのスクロールは距離が長いほど時間がかかるので、自前で動かす
export function scrollToTop(duration = 600) {
  const start = window.scrollY; // 押した時点のスクロール位置
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || start <= 0) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  // 遠くから戻るときは、先頭の手前まで一気に飛んでから動かす
  // ページ全体を短時間で描かせると、iPhoneではメモリが足りずにページが落ちる
  const from = Math.min(start, window.innerHeight * 2);
  if (from < start) window.scrollTo({ top: from, behavior: "instant" });

  const startTime = performance.now();
  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / duration);
    // 終わりに向けて減速する
    const eased = 1 - (1 - progress) ** 3;
    window.scrollTo({ top: from * (1 - eased), behavior: "instant" });
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
