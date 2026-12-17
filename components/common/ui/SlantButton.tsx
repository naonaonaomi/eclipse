// 左右を斜めに切った、ライム色のボタン。href を渡すとリンクになる
// 大きさはここで決める。スマホは高さ52px・文字16px・斜め20px・矢印22px、PCは高さ80px・文字24px・斜め32px・矢印36px
// size が small のときは、スマホは高さ46px・斜め18px、PCは高さ64px・斜め26px

import Link from "next/link";
import type { ReactNode } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import styles from "./SlantButton.module.css";

export default function SlantButton({ className = "", arrowClassName = "", size = "default", href, onClick, shine = false, triangle = false, children }: {
  className?: string;          // 幅、左右の余白、文字の間隔
  arrowClassName?: string;     // 矢印の右からの位置
  size?: "default" | "small";  // 高さ。渡さないときは既定の高さ
  href?: string;               // 移動先。渡さないときは button になる
  onClick?: () => void;        // 押したときの処理
  shine?: boolean;             // ホバーで光の筋を流すか
  triangle?: boolean;          // 矢印の代わりに右向きの三角を出すか
  children: ReactNode;         // ボタンに出す文字
}) {
  const classes = `${styles["slant-button"]} ${shine ? styles["shine"] : ""}
    press-shrink relative flex min-h-[44px] items-center justify-center bg-lime text-[4.1vw] font-bold text-black
    ${size === "small"
      ? "h-[11.79vw] [--slant:4.54vw] desktop:h-[3.33vw] desktop:[--slant:1.33vw]"
      : "h-[13.33vw] [--slant:5.13vw] desktop:h-[4.17vw] desktop:[--slant:1.67vw]"}
    desktop:text-[1.25vw] ${className}`;

  // 右向きの矢印。triangle のときは三角を出す
  const arrow = triangle ? (
    <span
      className={`right-triangle absolute ${size === "small" ? "h-[2.82vw] desktop:h-[.76vw]" : "h-[3.59vw] desktop:h-[1.04vw]"} ${arrowClassName}`}
      aria-hidden="true"
    />
  ) : (
    <MdOutlineKeyboardArrowRight
      className={`absolute h-[5.64vw] w-[5.64vw] flex-none desktop:h-[1.88vw] desktop:w-[1.88vw] ${arrowClassName}`}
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
