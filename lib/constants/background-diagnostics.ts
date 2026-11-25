// 固定背景の検証条件。originalから一度に一つの条件だけを変更する
export const backgroundDiagnosticModes = [
  "off",
  "original",
  "no-images",
  "no-overlay",
  "isolated",
  "small-viewport",
  "nonnegative",
  "promoted",
  "absolute",
] as const;

// URLで選択できる検証条件
export type BackgroundDiagnosticMode = typeof backgroundDiagnosticModes[number];

// 検証URLに付けるパラメーター名
export const backgroundDiagnosticParameter = "bg-test";

// 未指定や不正な値は、背景を非表示にする比較基準へ戻す
export function parseBackgroundDiagnosticMode(value: string | null): BackgroundDiagnosticMode {
  return backgroundDiagnosticModes.find((mode) => mode === value) ?? "off";
}
