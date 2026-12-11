// 左右を斜めに切った、ライム色のボタン。href を渡すとリンクになる
// 大きさはここで決める。スマホは高さ52px・文字16px・斜め20px・矢印22px、PCは高さ80px・文字24px・斜め32px・矢印36px

import Link from "next/link";
import type { ReactNode } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import styles from "./SlantButton.module.css";

export default function SlantButton({ className = "", arrowClassName = "", href, onClick, shine = false, children }: {
  className?: string;      // 幅、左右の余白、文字の間隔
  arrowClassName?: string; // 矢印の右からの位置
  href?: string;           // 移動先。渡さないときは button になる
  onClick?: () => void;    // 押したときの処理
  shine?: boolean;         // ホバーで光の筋を流すか
  children: ReactNode;     // ボタンに出す文字
}) {
  const classes = `${styles["slant-button"]} ${shine ? styles["shine"] : ""} relative flex h-[13.33vw] min-h-[44px] items-center justify-center bg-lime text-[4.1vw] font-bold text-black
    [--slant:5.13vw] desktop:h-[4.17vw] desktop:text-[1.25vw] desktop:[--slant:1.67vw] ${className}`;

  // 右向きの矢印
  const arrow = (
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
