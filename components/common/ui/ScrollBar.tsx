// 横スクロールする要素と連動する独自のスクロールバー

"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type RefObject,
} from "react";
import { clamp } from "@/lib/utils/number";
import { maxScroll } from "@/lib/utils/scroll";

// つまみの状態
type Thumb = {
  progress: number;    // 進み具合（0〜1）
  ratio: number;       // 見えている割合（0〜1）
  scrollable: boolean; // スクロールできるか
};

export default function ScrollBar({ targetRef, controls, label, status, onScrub, onDark = false, className = "" }: {
  targetRef: RefObject<HTMLElement | null>; // 横スクロールする要素
  controls: string;                         // 横スクロールする要素の id
  label: string;                            // 読み上げ用の名前
  status?: string;                          // 読み上げで進み具合に添える説明
  onScrub?: () => void;                     // バーの操作でスクロールした直後に呼ぶ
  onDark?: boolean;                         // 黒地用の色にするか
  className?: string;                       // 置き場所と幅のクラス
}) {
  const barRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ pointerId: number; offset: number } | null>(null);
  const frame = useRef(0);
  const [thumb, setThumb] = useState<Thumb>({ progress: 0, ratio: 1, scrollable: false });
  const [dragging, setDragging] = useState(false);
  const [pointerFocus, setPointerFocus] = useState(false);

  // スクロール位置を、つまみの幅と位置へ反映する
  const update = useCallback(() => {
    const target = targetRef.current;
    if (!target) return;

    const maximum = maxScroll(target);
    const next: Thumb = {
      progress: maximum > 0 ? clamp(target.scrollLeft, 0, maximum) / maximum : 0,
      ratio: target.clientWidth / Math.max(1, target.scrollWidth),
      scrollable: maximum >= 1,
    };
    setThumb((previous) => (
      Object.entries(next).every(([key, value]) => previous[key as keyof Thumb] === value) ? previous : next
    ));
  }, [targetRef]);

  // スクロールと表示幅の変化を監視する
  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    const handleScroll = () => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(update);
    target.addEventListener("scroll", handleScroll, { passive: true });
    observer.observe(target);

    return () => {
      target.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [targetRef, update]);

  // 指定した位置へ即座にスクロールする
  const jumpTo = (position: number) => {
    const target = targetRef.current;
    if (!target) return;

    target.scrollTo({ left: clamp(position, 0, maxScroll(target)), behavior: "instant" });
    onScrub?.();
    update();
  };

  // ドラッグ中のポインター位置へスクロールする
  const scrubTo = (clientX: number) => {
    const target = targetRef.current;
    const bar = barRef.current;
    const thumbElement = thumbRef.current;
    if (!target || !bar || !thumbElement || !drag.current) return;

    const travel = bar.clientWidth - thumbElement.offsetWidth;
    const x = clientX - bar.getBoundingClientRect().left - drag.current.offset;
    jumpTo(travel > 0 ? clamp(x / travel, 0, 1) * maxScroll(target) : 0);
  };

  // つまみを押したら、ドラッグを始める
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = targetRef.current;
    const bar = barRef.current;
    const thumbElement = thumbRef.current;
    if (!target || !bar || !thumbElement) return;
    if (event.button !== 0 || maxScroll(target) < 1 || drag.current) return;
    if (!thumbElement.contains(event.target as Node)) return;

    event.preventDefault();
    setPointerFocus(true);
    bar.focus({ preventScroll: true });
    // 進行中のスムーススクロールを止める
    jumpTo(target.scrollLeft);

    drag.current = {
      pointerId: event.pointerId,
      offset: event.clientX - thumbElement.getBoundingClientRect().left,
    };
    setDragging(true);
    bar.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId === event.pointerId) scrubTo(event.clientX);
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.pointerId !== event.pointerId) return;

    drag.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    update();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = targetRef.current;
    if (!target) return;

    // フォーカスの枠を出す
    setPointerFocus(false);

    const step = target.clientWidth / 10;
    const positions: Record<string, number> = {
      ArrowLeft: target.scrollLeft - step,
      ArrowRight: target.scrollLeft + step,
      PageUp: target.scrollLeft - target.clientWidth,
      PageDown: target.scrollLeft + target.clientWidth,
      Home: 0,
      End: maxScroll(target),
    };
    if (event.key in positions) {
      event.preventDefault();
      jumpTo(positions[event.key]);
    }
  };

  const percent = Math.round(thumb.progress * 100);

  return (
    // スクロールできないときは、場所を残して隠す
    // --ink はレール、--thumb はつまみ、--thumb-active は操作中のつまみ、--grip は縦線の色
    <div
      ref={barRef}
      className={`group relative h-[13.59vw] select-none [--grip:var(--color-lime)]
        [--ink:var(--color-black)] [--thumb-active:var(--color-purple)]
        [--thumb:var(--color-black)] [container-type:inline-size] ${className}
        aria-disabled:invisible data-[dragging=true]:cursor-grabbing data-[on-dark=true]:[--grip:var(--color-black)]
        data-[on-dark=true]:[--ink:var(--color-white)] data-[on-dark=true]:[--thumb-active:var(--color-lime-hover)]
        data-[on-dark=true]:[--thumb:var(--color-lime)] data-[pointer-focus=true]:outline-none!
        desktop:h-[2.76vw]`}
      style={{ "--ratio": thumb.ratio, "--progress": thumb.progress } as CSSProperties}
      role="scrollbar"
      tabIndex={0}
      data-dragging={dragging}
      data-pointer-focus={pointerFocus}
      data-on-dark={onDark}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onLostPointerCapture={finishDrag}
      onKeyDown={handleKeyDown}
      onBlur={() => setPointerFocus(false)}
      aria-label={label}
      aria-controls={controls}
      aria-orientation="horizontal"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-valuetext={status ? `${percent}%, ${status}` : `${percent}%`}
      aria-disabled={!thumb.scrollable}
    >
      {/* レール */}
      <span
        className="pointer-events-none absolute inset-x-0 top-[calc(50%_-_2.05vw)] h-[4.1vw]
          bg-[color:color-mix(in_srgb,var(--ink)_20%,transparent)] [clip-path:polygon(1.54vw_0,100%_0,calc(100%_-_1.54vw)_100%,0_100%)]
          desktop:top-[calc(50%_-_.42vw)] desktop:h-[.83vw] desktop:[clip-path:polygon(.31vw_0,100%_0,calc(100%_-_.31vw)_100%,0_100%)]"
        aria-hidden="true"
      />

      {/* つまみ。バーの高さいっぱいを押せる */}
      <span
        ref={thumbRef}
        className="group/thumb absolute inset-y-0 left-0 w-[var(--thumb-width)]
          [transform:translateX(calc(var(--progress)_*_(100cqw_-_var(--thumb-width))))] cursor-grab touch-none will-change-transform
          [--thumb-width:max(10.26vw,calc(var(--ratio)_*_100cqw))] group-aria-disabled:cursor-default
          group-data-[dragging=true]:cursor-grabbing
          desktop:[--thumb-width:max(2.08vw,calc(var(--ratio)_*_100cqw))]"
        aria-hidden="true"
      >
        {/* つまみの形 */}
        <span
          className="absolute inset-x-0 top-[calc(50%_-_2.56vw)] grid h-[5.13vw] place-items-center bg-[color:var(--thumb)]
            [clip-path:polygon(1.54vw_0,100%_0,calc(100%_-_1.54vw)_100%,0_100%)]
            group-hover/thumb:bg-[color:var(--thumb-active)] group-data-[dragging=true]:bg-[color:var(--thumb-active)]
            desktop:top-[calc(50%_-_.52vw)] desktop:h-[1.04vw] desktop:[clip-path:polygon(.31vw_0,100%_0,calc(100%_-_.31vw)_100%,0_100%)]"
        >
          {/* つまみの中央の縦線 */}
          <span className="pointer-events-none flex gap-[1.03vw] desktop:gap-[.21vw]">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className="h-[2.05vw] w-[.51vw] bg-[color:var(--grip)] desktop:h-[.42vw] desktop:w-[max(1px,.1vw)]"
              />
            ))}
          </span>
        </span>
      </span>
    </div>
  );
}
