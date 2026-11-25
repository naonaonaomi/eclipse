// URLで検証条件を選び、固定背景の描画を比較する

"use client";

import Image from "next/image";
import { useEffect, useSyncExternalStore } from "react";
import {
  backgroundDiagnosticParameter,
  parseBackgroundDiagnosticMode,
  type BackgroundDiagnosticMode,
} from "@/lib/constants/background-diagnostics";
import styles from "./BackgroundDiagnostic.module.css";

// 戻る・進む操作でURLの検証条件を読み直す
function subscribeLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

// 検証URLはページを読み込み直して比較する
function getMode() {
  return parseBackgroundDiagnosticMode(new URLSearchParams(window.location.search).get(backgroundDiagnosticParameter));
}

// サーバー描画時は従来の非表示状態にして、画面表示の不一致を防ぐ
function getServerMode(): BackgroundDiagnosticMode {
  return "off";
}

export default function BackgroundDiagnostic() {
  const mode = useSyncExternalStore(subscribeLocation, getMode, getServerMode);

  // この条件だけ、背景と本文の重ね順をbodyの内側で完結させる
  useEffect(() => {
    if (mode !== "isolated") return;
    const previousIsolation = document.body.style.isolation;
    document.body.style.isolation = "isolate";
    return () => {
      document.body.style.isolation = previousIsolation;
    };
  }, [mode]);

  return (
    <div
      className={`${styles.background} pointer-events-none fixed top-0 left-0 -z-1 w-full ${mode === "off" ? "hidden" : ""} ${mode === "small-viewport" ? "h-svh" : "h-lvh"}`}
      data-background-test={mode}
      aria-hidden="true"
    >
      {/* 背景画像 */}
      <Image
        src="/eclipse/bg_blur.png"
        alt=""
        fill
        sizes="100vw"
        className={mode === "no-images" ? "hidden" : "object-cover desktop:hidden"}
      />
      <Image
        src="/eclipse/bg-desktop_blur.png"
        alt=""
        fill
        sizes="100vw"
        className={mode === "no-images" ? "hidden" : "hidden object-cover desktop:block"}
      />
      {/* 黒い幕 */}
      <div className={`absolute inset-0 bg-black/90 ${mode === "no-overlay" ? "hidden" : ""}`} />
    </div>
  );
}
