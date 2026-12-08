// ヘッダーの言語の一覧。スマホは全画面、PCは小窓で出す

import type { ReactNode } from "react";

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
      className={`invisible fixed inset-0 overflow-y-auto overscroll-contain bg-black px-[var(--gutter)] pt-[72px] pb-[10.26vw] text-white opacity-0 ${className}
        transition-[opacity,visibility] duration-200 motion-reduce:transition-none data-[open=true]:visible data-[open=true]:opacity-100
        desktop:absolute desktop:inset-auto desktop:border desktop:border-lime desktop:p-[8px]
        desktop:shadow-[0_16px_48px_color-mix(in_srgb,var(--color-black)_35%,transparent)] desktop:transition-none`}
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
