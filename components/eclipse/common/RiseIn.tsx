// 画面に入った中身を、下から浮かび上がらせる共通の枠

"use client";

import { useRef, type ReactNode } from "react";
import useReveal from "@/lib/hooks/useReveal";

export default function RiseIn({ className = "", mobileOnly = false, watchId, children }: {
  className?: string;    
  mobileOnly?: boolean;  // スマホだけで動かすか
  watchId?: string;      // この id の要素と同時に動かす
  children: ReactNode;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const shown = useReveal(frameRef, watchId); // 画面に入ったか

  return (
    <div
      ref={frameRef}
      className={`${className} ${shown ? "translate-y-0 opacity-100" : "translate-y-[6.15vw] opacity-0 desktop:translate-y-[1.25vw]"}
        ${mobileOnly ? "desktop:translate-y-0 desktop:opacity-100 desktop:transition-none" : ""}
        transition-[opacity,translate] duration-700 ease-[var(--speed)] motion-reduce:transition-none`}
    >
      {children}
    </div>
  );
}
