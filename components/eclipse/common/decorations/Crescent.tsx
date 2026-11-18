// 日食のような三日月の飾り。左が太く、右へ向かって細くなる

export default function Crescent({ className = "" }: {
  className?: string; // 大きさ・位置・色のクラス
}) {
  return (
    <span
      className={`block rounded-full bg-[radial-gradient(circle_closest-side_at_56.3%_50%,transparent_calc(100.92%_-_.25px),currentColor_calc(100.92%_+_.25px))] ${className}`}
      aria-hidden="true"
    ></span>
  );
}
