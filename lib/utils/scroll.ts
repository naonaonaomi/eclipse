// スクロールを扱う共通の関数

// 横にスクロールできる最大の距離
export function maxScroll(target: HTMLElement) {
  return Math.max(0, target.scrollWidth - target.clientWidth);
}

// ページの先頭へ、決まった時間で戻る
export function scrollToTop(duration = 600) {
  const start = window.scrollY;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || start <= 0) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  const startTime = performance.now();
  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / duration);
    // 終わりに向けて減速する
    const eased = 1 - (1 - progress) ** 3;
    window.scrollTo({ top: start * (1 - eased), behavior: "instant" });
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// 固定したときのページのスクロール位置。固定していないときは null
let lockedTop: number | null = null;

// ページのスクロール位置。固定している間は、固定したときの位置を返す
export function pageScrollTop() {
  return lockedTop ?? window.scrollY;
}

// ページを、今の位置のまま動かないように固定する
export function lockPageScroll() {
  if (lockedTop !== null) return;

  lockedTop = window.scrollY;
  Object.assign(document.body.style, { position: "fixed", top: `${-lockedTop}px`, width: "100%" });
}

// 固定を外し、元のスクロール位置へ戻す
export function unlockPageScroll() {
  if (lockedTop === null) return;

  Object.assign(document.body.style, { position: "", top: "", width: "" });
  window.scrollTo({ top: lockedTop, behavior: "instant" });
  lockedTop = null;
}
