import Link from "next/link";

// TOPで横並びに表示する作品サムネカード
type Props = {
  href: string;
  label: string;
  title: string;
  description: string;
};

export default function WorkThumbnail({ href, label, title, description }: Props) {
  return (
    <Link
      href={href}
      className="group flex flex-1 flex-col overflow-hidden rounded-xl border border-black/20
        transition-colors hover:border-lime-hover/60"
    >
      {/* サムネ画像プレースホルダ（後で画像に差し替え） */}
      <div className="flex aspect-video items-center justify-center bg-lime text-black">
        thumbnail
      </div>
      <div className="p-5">
        <span className="text-xs text-purple">{label}</span>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-black">{description}</p>
      </div>
    </Link>
  );
}
