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

// スクロール位置から決まるつまみの状態
type Thumb = {
  progress: number;    // スクロールの進み具合（0〜1）
  ratio: number;       // 全体のうち画面に見えている割合（0〜1）
  scrollable: boolean; // スクロールできる余地があるか
};

export default function ScrollBar({ targetRef, controls, label, status, onScrub, className = "" }: {
  targetRef: RefObject<HTMLElement | null>; // 横スクロールする要素
  controls: string;                         // 横スクロールする要素の id
  label: string;                            // 読み上げ用の名前
  status?: string;                          // 読み上げ時に進み具合の後へ添える説明
  onScrub?: () => void;                     // このバーの操作でスクロールさせた直後に呼ぶ
  className?: string;                       // 置き場所と幅を決めるクラス
}) {
  const barRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ pointerId: number; offset: number } | null>(null);
  const frame = useRef(0);
  const [thumb, setThumb] = useState<Thumb>({ progress: 0, ratio: 1, scrollable: false });
  const [dragging, setDragging] = useState(false);
  const [pointerFocus, setPointerFocus] = useState(false);

  // 今のスクロール位置を読み取り、つまみの幅と位置へ反映する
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

  // スクロールと表示幅の変化を監視する。幅の監視は始めた直後にも1回呼ばれる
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

  // 指定した位置へ、アニメーションなしで即座にスクロールする
  const jumpTo = (position: number) => {
    const target = targetRef.current;
    if (!target) return;

    target.scrollTo({ left: clamp(position, 0, maxScroll(target)), behavior: "instant" });
    onScrub?.();
    update();
  };

  // ドラッグ中のポインター位置に合わせてスクロールする
  const scrubTo = (clientX: number) => {
    const target = targetRef.current;
    const bar = barRef.current;
    const thumbElement = thumbRef.current;
    if (!target || !bar || !thumbElement || !drag.current) return;

    const travel = bar.clientWidth - thumbElement.offsetWidth;
    const x = clientX - bar.getBoundingClientRect().left - drag.current.offset;
    jumpTo(travel > 0 ? clamp(x / travel, 0, 1) * maxScroll(target) : 0);
  };

  // つまみを掴むとドラッグ開始。レールを押したときは、つまみの中央をその位置へ移す
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const target = targetRef.current;
    const bar = barRef.current;
    const thumbElement = thumbRef.current;
    if (!target || !bar || !thumbElement) return;
    if (event.button !== 0 || maxScroll(target) < 1 || drag.current) return;

    event.preventDefault();
    setPointerFocus(true);
    bar.focus({ preventScroll: true });
    // 進行中のスムーススクロールを止めてから、つまみを直接動かす
    jumpTo(target.scrollLeft);

    const box = thumbElement.getBoundingClientRect();
    const onThumb = thumbElement.contains(event.target as Node);
    drag.current = {
      pointerId: event.pointerId,
      offset: onThumb ? event.clientX - box.left : box.width / 2,
    };
    setDragging(true);
    bar.setPointerCapture(event.pointerId);
    if (!onThumb) scrubTo(event.clientX);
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

    // キーボードでの操作に切り替わったので、フォーカスの枠を出す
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
    // 見た目と高さだけを持つ。置き場所と幅は、使う側が className で渡すクラスで決める
    // スクロールできる余地がないときは、場所を残したまま見えなくする
    <div
      ref={barRef}
      className={`group relative h-[13.59vw] cursor-pointer touch-none select-none [container-type:inline-size] ${className}
        aria-disabled:invisible data-[dragging=true]:cursor-grabbing data-[pointer-focus=true]:outline-none! desktop:h-[2.76vw]`}
      style={{ "--ratio": thumb.ratio, "--progress": thumb.progress } as CSSProperties}
      role="scrollbar"
      tabIndex={0}
      data-dragging={dragging}
      data-pointer-focus={pointerFocus}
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
      {/* レール。切り抜きは箱の 1px 外側に広げ、角だけを落として枠線の直線部分は削らない */}
      <span
        className="pointer-events-none absolute inset-x-0 top-[4.1vw] h-[5.13vw] border-[length:var(--line-2)] border-black bg-white [clip-path:polygon(-1px_-1px,calc(100%_-_1.79vw_-_1px)_-1px,calc(100%_+_1px)_calc(1.54vw_+_1px),calc(100%_+_1px)_calc(100%_+_1px),calc(1.79vw_+_1px)_calc(100%_+_1px),-1px_calc(100%_-_1.54vw_-_1px))] before:absolute before:inset-x-[1.79vw] before:inset-y-0 before:border-y-[1.38vw] before:border-transparent before:bg-lime/45 before:bg-clip-padding
          desktop:top-[.83vw] desktop:h-[1.04vw] desktop:[clip-path:polygon(-1px_-1px,calc(100%_-_.36vw_-_1px)_-1px,calc(100%_+_1px)_calc(.31vw_+_1px),calc(100%_+_1px)_calc(100%_+_1px),calc(.36vw_+_1px)_calc(100%_+_1px),-1px_calc(100%_-_.31vw_-_1px))] desktop:before:inset-x-[.36vw] desktop:before:border-y-[.28vw]"
        aria-hidden="true"
      ></span>
      {/* つまみ */}
      <span
        ref={thumbRef}
        className="absolute top-[3.08vw] left-0 grid [transform:translateX(calc(var(--progress)_*_(100cqw_-_var(--thumb-width))))] will-change-transform h-[7.18vw] w-[var(--thumb-width)] cursor-grab place-items-center border-[length:var(--line-2)] border-black bg-lime shadow-[inset_0_0_0_var(--line-2)_color-mix(in_srgb,var(--color-lime)_45%,var(--color-white))] [--thumb-width:max(10.26vw,calc(var(--ratio)_*_100cqw))] [clip-path:polygon(-1px_-1px,calc(100%_-_1.79vw_-_1px)_-1px,calc(100%_+_1px)_calc(1.79vw_+_1px),calc(100%_+_1px)_calc(100%_+_1px),calc(1.79vw_+_1px)_calc(100%_+_1px),-1px_calc(100%_-_1.79vw_-_1px))]
          group-hover:bg-lime-hover group-focus-visible:bg-lime-hover group-aria-disabled:cursor-default group-data-[dragging=true]:cursor-grabbing desktop:top-[.63vw] desktop:h-[1.46vw] desktop:[--thumb-width:max(2.08vw,calc(var(--ratio)_*_100cqw))] desktop:[clip-path:polygon(-1px_-1px,calc(100%_-_.36vw_-_1px)_-1px,calc(100%_+_1px)_calc(.36vw_+_1px),calc(100%_+_1px)_calc(100%_+_1px),calc(.36vw_+_1px)_calc(100%_+_1px),-1px_calc(100%_-_.36vw_-_1px))]"
        aria-hidden="true"
      >
        {/* つまみの中央の縦線 */}
        <span
          className="pointer-events-none h-[3.08vw] w-[4.36vw] [background:repeating-linear-gradient(90deg,var(--color-black)_0_.51vw,transparent_.51vw_1.54vw)]
            desktop:h-[.63vw] desktop:w-[.89vw] desktop:[background:repeating-linear-gradient(90deg,var(--color-black)_0_.1vw,transparent_.1vw_.31vw)]"
        ></span>
      </span>
    </div>
  );
}
