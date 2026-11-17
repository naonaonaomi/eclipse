// スクロールを扱う共通の関数

// 横にスクロールできる最大の距離
export function maxScroll(target: HTMLElement) {
  return Math.max(0, target.scrollWidth - target.clientWidth);
}
