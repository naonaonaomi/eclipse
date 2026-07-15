import Link from "next/link";

// 各セクション共通の見出し。moreLink を渡すと右端に more リンクが出る
type Props = {
  title: string;
  japanese: string;
  moreLink?: string;
};

export default function SectionHeading({ title, japanese, moreLink }: Props) {
  return (
    <div className="flex items-end justify-between border-b border-zinc-800 pb-4">
      <h2 className="flex items-baseline gap-4">
        <span className="text-3xl font-bold tracking-[0.2em] text-zinc-100">
          {title}
        </span>
        <span className="text-sm text-zinc-500">{japanese}</span>
      </h2>

      {moreLink && (
        <Link
          href={moreLink}
          className="shrink-0 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
        >
          more →
        </Link>
      )}
    </div>
  );
}
