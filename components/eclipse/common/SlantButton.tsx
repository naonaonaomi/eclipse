// 左右を斜めに切った、ライム色のボタン。href を渡すとリンクになる

import Link from "next/link";
import type { ReactNode } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import styles from "./SlantButton.module.css";

export default function SlantButton({ className = "", arrowClassName = "", href, onClick, shine = false, children }: {
  className?: string;      // 大きさ、文字、斜めに切る幅（--slant）
  arrowClassName?: string; // 矢印の大きさと右からの位置
  href?: string;           // 移動先。渡さないときは button になる
  onClick?: () => void;    // 押したときの処理
  shine?: boolean;         // ホバーで光の筋を流すか
  children: ReactNode;     // ボタンに出す文字
}) {
  const classes = `${styles["slant-button"]} ${shine ? styles["shine"] : ""} relative flex items-center justify-center bg-lime font-bold text-black
    transition-[scale] duration-300 ease-out active:scale-[.9] motion-reduce:transition-none ${className}`;

  // 右向きの矢印
  const arrow = (
    <MdOutlineKeyboardArrowRight
      className={`absolute flex-none ${arrowClassName}`}
      aria-hidden="true"
    />
  );

  if (href) {
    return (
      <Link
        className={classes}
        href={href}
        onClick={onClick}
      >
        {children}
        {arrow}
      </Link>
    );
  }

  return (
    <button
      className={`${classes} cursor-pointer`}
      type="button"
      onClick={onClick}
    >
      {children}
      {arrow}
    </button>
  );
}
