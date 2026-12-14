// 中身を黒い画面いっぱいに拡大して見せる、ビューアーの土台
// 開閉、閉じるボタン、後ろのページの固定、ブラウザの「戻る」で閉じる動きを受け持つ

"use client";

import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { HiXMark } from "react-icons/hi2";

export default function ViewerDialog({ open, onClose, label, closeLabel, className = "", style, children }: {
  open: boolean;         // 開いているか
  onClose: () => void;   // 閉じたあとに呼ぶ。ここで open を false に戻す
  label?: string;        // ビューアーの読み上げ用の名前
  closeLabel: string;    // 閉じるボタンの読み上げ
  className?: string;    // 中身の枠の幅、並べ方、上下の余白
  style?: CSSProperties; // 中身の枠に渡す CSS 変数
  children: ReactNode;   // 拡大して見せる中身。押しても閉じない要素に data-viewer-content を付ける
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const historyPushedRef = useRef(false); // 開いたときの履歴を積んでいるか

  // 開いたら後ろのページを止め、履歴を1つ積む
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!open) {
      dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
    if (!historyPushedRef.current) {
      window.history.pushState(null, "", window.location.href);
      historyPushedRef.current = true;
    }
    document.documentElement.style.overflow = "hidden";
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
    document.documentElement.style.overflow = "";
    if (historyPushedRef.current) {
      historyPushedRef.current = false;
      window.history.back();
    }
    onClose();
  };

  // data-viewer-content を付けた要素の外側を押したら閉じる
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (!(event.target as HTMLElement).closest("[data-viewer-content]")) dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-black/95 p-0 leading-[normal] text-white backdrop-blur-[1.03vw]
        backdrop:bg-transparent desktop:backdrop-blur-[.21vw]"
      onClick={handleClick}
      onClose={handleClose}
      aria-label={label}
    >
      <div className="flex min-h-full items-center justify-center">
        {/* 中身と閉じるボタン */}
        <div
          className={`relative ${className}`}
          style={style}
        >
          {/* 閉じるボタン */}
          <button
            className="absolute right-0 bottom-full flex h-[11.28vw] min-h-[44px] w-[11.28vw] min-w-[44px] cursor-pointer items-center justify-end text-white
              transition-[color] duration-200 hover:text-lime focus-visible:outline-lime! motion-reduce:transition-none desktop:h-[3.13vw] desktop:w-[3.13vw]"
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={closeLabel}
          >
            <HiXMark
              className="h-[8.21vw] w-[8.21vw] flex-none desktop:h-[2.08vw] desktop:w-[2.08vw]"
              aria-hidden="true"
            />
          </button>

          {children}
        </div>
      </div>
    </dialog>
  );
}
