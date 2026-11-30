// ヘッダーの言語選択で開く、言語を2列に並べる一覧。スマホは画面全体を覆い、PCは小窓で出す

import type { ReactNode } from "react";

// 一覧の項目の見た目。ホバーで薄いライム、選択中はライムで塗る
export const languageMenuItemClasses = `flex min-h-[calc(44px_+_5.13vw)] items-center px-[12px] py-[8px] text-[4.1vw] tracking-[.04em] desktop:min-h-[48px] desktop:text-[12px]
  transition-[color,background-color] duration-200 hover:bg-lime-hover hover:text-black focus-visible:outline-2! focus-visible:outline-offset-4! focus-visible:outline-lime!
  motion-reduce:transition-none aria-[current=page]:bg-lime aria-[current=page]:text-black aria-pressed:bg-lime aria-pressed:text-black`;

export default function LanguageMenu({ id, label, open, onClose, as: Tag = "nav", className = "", children }: {
  id: string;           // 開くボタンの aria-controls に渡す id
  label: string;        // 読み上げ用の名前
  open: boolean;        // 開いているか
  onClose: () => void;  // 項目のない所を押したときに呼ぶ
  as?: "nav" | "div";   // リンクを並べるなら nav、ボタンを並べるなら div
  className?: string;   // PCでの位置と大きさ
  children: ReactNode;  // 並べる項目
}) {
  return (
    <Tag
      id={id}
      className={`invisible fixed inset-0 overflow-y-auto overscroll-contain bg-black px-[var(--gutter)] pt-[72px] pb-[10.26vw] text-white opacity-0
        transition-[opacity,visibility] duration-200 motion-reduce:transition-none data-[open=true]:visible data-[open=true]:opacity-100
        desktop:absolute desktop:inset-auto desktop:border desktop:border-lime desktop:p-[8px] desktop:shadow-[0_16px_48px_color-mix(in_srgb,var(--color-black)_35%,transparent)] desktop:transition-none ${className}`}
      role={Tag === "div" ? "group" : undefined}
      aria-label={label}
      data-open={open}
      inert={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {/* 項目の一覧 */}
      <div className="mt-[1.54vw] grid grid-cols-2 gap-x-px desktop:mt-[0] desktop:gap-y-px">
        {children}
      </div>
    </Tag>
  );
}
