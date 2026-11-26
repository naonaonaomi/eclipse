// ヘッダーの言語選択で開く、言語を2列に並べる一覧

import type { ReactNode } from "react";

// 一覧の項目の見た目。ホバーで薄いライム、選択中はライムで塗る
export const languageMenuItemClasses = `flex min-h-[48px] items-center px-[12px] py-[8px]
  transition-[color,background-color] duration-200 hover:bg-lime-hover hover:text-black focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime! 
  motion-reduce:transition-none aria-[current=page]:bg-lime aria-[current=page]:text-black aria-pressed:bg-lime aria-pressed:text-black`;

export default function LanguageMenu({ id, label, open, as: Tag = "nav", className = "", children }: {
  id: string;           // 開くボタンの aria-controls に渡す id
  label: string;        // 読み上げ用の名前
  open: boolean;        // 開いているか
  as?: "nav" | "div";   // リンクを並べるなら nav、ボタンを並べるなら div
  className?: string;   // 位置と大きさ
  children: ReactNode;  // 並べる項目
}) {
  return (
    <Tag
      id={id}
      className={`grid grid-cols-2 gap-px overflow-y-auto border border-lime bg-black p-[8px] text-white shadow-[0_16px_48px_color-mix(in_srgb,var(--color-black)_35%,transparent)] ${className}`}
      role={Tag === "div" ? "group" : undefined}
      aria-label={label}
      hidden={!open}
    >
      {children}
    </Tag>
  );
}
