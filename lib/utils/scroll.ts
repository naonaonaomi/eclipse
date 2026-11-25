// スクロールを扱う共通の関数

// 横にスクロールできる最大の距離
export function maxScroll(target: HTMLElement) {
  return Math.max(0, target.scrollWidth - target.clientWidth);
}

// ジャンプ中かどうかと、前の移動を終了する処理を共有する
let jumping = false;
let stopJump: (() => void) | undefined;
let topFrame = 0;

// 登場アニメーションを省略するかを判定する
export function isSectionJumping() {
  return jumping;
}

// 移動が止まるまで登場アニメーションを抑え、手動操作で監視とTOP移動を終了する
function beginSectionJump() {
  stopJump?.();
  jumping = true;
  let previousY = window.scrollY;
  let lastMovement = performance.now();
  let watchFrame = 0;

  const finish = () => {
    jumping = false;
    cancelAnimationFrame(watchFrame);
    cancelAnimationFrame(topFrame);
    topFrame = 0;
    window.removeEventListener("touchstart", finish);
    window.removeEventListener("wheel", finish);
    window.removeEventListener("keydown", finish);
    stopJump = undefined;
  };

  const watch = (now: number) => {
    if (window.scrollY !== previousY) {
      previousY = window.scrollY;
      lastMovement = now;
    }
    // 最後のIntersectionObserverの通知を受けてから抑制を解除する
    if (topFrame === 0 && now - lastMovement >= 200) {
      finish();
      return;
    }
    watchFrame = requestAnimationFrame(watch);
  };

  stopJump = finish;
  window.addEventListener("touchstart", finish, { passive: true });
  window.addEventListener("wheel", finish, { passive: true });
  window.addEventListener("keydown", finish);
  watchFrame = requestAnimationFrame(watch);
}

// ページ全体を滑らかに移動し、決まった時間で先頭へ戻る
export function scrollToTop(duration = 600) {
  beginSectionJump();
  const start = window.scrollY;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || start <= 0 || duration <= 0) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  const startTime = performance.now();
  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - (1 - progress) ** 3;
    window.scrollTo({ top: start * (1 - eased), behavior: "instant" });
    topFrame = progress < 1 ? requestAnimationFrame(step) : 0;
  };
  topFrame = requestAnimationFrame(step);
}

// 登場アニメーションを抑え、ブラウザ標準のスクロールでセクションへ移動する
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  beginSectionJump();
  target.scrollIntoView();
}
