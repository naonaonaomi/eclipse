// 中身を黒い画面いっぱいに拡大して見せる、ビューアーの土台
// 開閉、後ろのページの固定、どこかを押すかブラウザの「戻る」で閉じる動きを受け持つ

"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { lockPageScroll, unlockPageScroll } from "@/lib/utils/scroll";

export default function ViewerDialog({ open, onClose, label, className = "", style, children }: {
  open: boolean;         // 開いているか
  onClose: () => void;   // 閉じたあとに呼ぶ。ここで open を false に戻す
  label?: string;        // ビューアーの読み上げ用の名前
  className?: string;    // 中身の枠の幅と上下の余白
  style?: CSSProperties; // 中身の枠に渡す CSS 変数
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
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none cursor-default overflow-y-auto bg-black/95 p-0 leading-[normal] text-white outline-none!
        backdrop-blur-[1.03vw] backdrop:bg-transparent desktop:backdrop-blur-[.21vw]"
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
        </div>
      </div>
    </dialog>
  );
}
