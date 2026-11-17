// 黒い地にライムの上線を引いた、項目を2列に並べる一覧。ヘッダーの言語選択とメニュー、NEWSの絞り込みで使う
// 位置と大きさは className で決める。中に並べる項目には modalItemClasses を付ける

import type { ReactNode } from "react";

// 一覧の項目に共通の見た目。ホバーで薄いライム、選択中（aria-current か aria-pressed）はライムで塗る
// 文字の大きさ・太さ・字間は、使う側で足す
export const modalItemClasses = `flex min-h-[48px] items-center px-[12px] py-[8px]
  transition-[color,background-color] duration-200 hover:bg-lime-hover hover:text-black focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! 
  motion-reduce:transition-none aria-[current=page]:bg-lime aria-[current=page]:text-black aria-pressed:bg-lime aria-pressed:text-black`;

export default function Modal({ id, label, open, as: Tag = "nav", className = "", children }: {
  id: string;           // 開くボタンの aria-controls から参照する
  label: string;        // スクリーンリーダー向けの名前
  open: boolean;        // 開いているか
  as?: "nav" | "div";   // 移動先を並べるなら nav、選択肢を並べるなら div
  className?: string;   // 位置と大きさのクラス
  children: ReactNode;  // 並べる項目
}) {
  return (
    <Tag
      id={id}
      className={`grid grid-cols-2 gap-px overflow-y-auto border-t-2 border-t-lime bg-black/95 p-[8px] text-white shadow-[0_16px_48px_color-mix(in_srgb,var(--color-black)_35%,transparent)] ${className}`}
      role={Tag === "div" ? "group" : undefined}
      aria-label={label}
      hidden={!open}
    >
      {children}
    </Tag>
  );
}
