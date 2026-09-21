import Link from "next/link";

// 各セクション共通の見出し。moreLink を渡すと端に more リンクが出る
type Props = {
  title: string;
  caption: string;
  moreLink?: string;
  moreLabel?: string;
};

export default function SectionHeading({
  title,
  caption,
  moreLink,
  moreLabel,
}: Props) {
  return (
    <div className="flex items-end justify-between border-b border-primary-500/25 pb-4">
      <h2 className="flex items-baseline gap-4">
        <span className="text-3xl font-bold tracking-[0.2em] text-ink-900">
          {title}
        </span>
        <span className="text-sm text-accent-600">{caption}</span>
      </h2>

      {moreLink && (
        <Link
          href={moreLink}
          className="shrink-0 text-sm text-ink-600 transition-colors hover:text-primary-600"
        >
          {moreLabel}
        </Link>
      )}
    </div>
  );
}
