// 中身を黒い画面いっぱいに拡大して見せる、ビューアーの土台
// 開閉、後ろのページの固定、どこかを押すかブラウザの「戻る」で閉じる動きを受け持つ

"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { HiXMark } from "react-icons/hi2";
import { lockPageScroll, unlockPageScroll } from "@/lib/utils/scroll";

export default function ViewerDialog({ open, onClose, label, className = "", style, markInside = false, children }: {
  open: boolean;         // 開いているか
  onClose: () => void;   // 閉じたあとに呼ぶ。ここで open を false に戻す
  label?: string;        // ビューアーの読み上げ用の名前
  className?: string;    // 中身の枠の幅と上下の余白
  style?: CSSProperties; // 中身の枠に渡す CSS 変数
  markInside?: boolean;  // スマホで×印を中身に重ねるか。重ねないときは中身の上に出す
  children: ReactNode;   // 拡大して見せる中身
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const historyPushedRef = useRef(false);  // 開いたときの履歴を積んでいるか
  const keyboardOpenedRef = useRef(false); // キーボードで開いたか

  // 開いたら後ろのページを止め、履歴を1つ積む
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!open) {
      dialog.close();
      return;
    }

    if (!dialog.open) {
      keyboardOpenedRef.current = document.activeElement?.matches(":focus-visible") ?? false;
      dialog.showModal();
    }
    if (!historyPushedRef.current) {
      window.history.pushState(null, "", window.location.href);
      historyPushedRef.current = true;
    }
    lockPageScroll();
  }, [open]);

  // ブラウザの「戻る」で閉じる
  useEffect(() => {
    const closeOnBack = () => {
      if (!historyPushedRef.current) return;

      historyPushedRef.current = false;
      dialogRef.current?.close();
    };

    window.addEventListener("popstate", closeOnBack);
    return () => window.removeEventListener("popstate", closeOnBack);
  }, []);

  // 閉じたらスクロールと、積んだ履歴を戻す
  const handleClose = () => {
    unlockPageScroll();
    if (historyPushedRef.current) {
      historyPushedRef.current = false;
      window.history.back();
    }
    // キーボード以外で開いたときは、戻ってきたフォーカスを外す
    if (!keyboardOpenedRef.current && document.activeElement instanceof HTMLElement) document.activeElement.blur();
    onClose();
  };

  // どこかを押したら閉じる。文字を選択しているときは閉じない
  const handleClick = () => {
    if (!window.getSelection()?.isCollapsed) return;

    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 h-full max-h-none w-full max-w-none cursor-default overflow-y-auto bg-black/95 leading-[normal] text-white
        outline-none! backdrop-blur-[1.03vw] backdrop:bg-transparent
        desktop:backdrop-blur-[.21vw]"
      onClick={handleClick}
      onClose={handleClose}
      aria-label={label}
    >
      <div className="flex min-h-full items-center justify-center">
        {/* 中身 */}
        <div
          className={`relative ${className}`}
          style={style}
        >
          {children}

          {/* 閉じられることを示す×印 */}
          <span
            className={`absolute right-[2.05vw] flex h-[8.21vw] w-[8.21vw] items-center justify-center
              ${markInside ? "top-[2.05vw]" : "bottom-full mb-[1.03vw]"}
              desktop:top-0 desktop:right-auto desktop:bottom-auto desktop:left-full desktop:mb-0
              desktop:ml-[.83vw] desktop:h-[2.08vw] desktop:w-[2.08vw]`}
            aria-hidden="true"
          >
            <HiXMark className="h-[6.15vw] w-[6.15vw] flex-none desktop:h-[2.08vw] desktop:w-[2.08vw]" />
          </span>
        </div>
      </div>
    </dialog>
  );
}
