// 数値を扱う共通の関数

// 値を最小と最大の間に収める
export function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value));
}
