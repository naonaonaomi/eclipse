import Link from "next/link";
import type { CharacterEntry } from "@/lib/game/characters";
import type { CharacterContent } from "@/lib/game/content/types";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";

// トップのCHARACTERSセクションと /game/characters の一覧で共用
type Props = {
  locale: Locale;
  entry: CharacterEntry;
  content: CharacterContent;
};

export default function CharacterCard({ locale, entry, content }: Props) {
  return (
    <Link
      href={localePath(locale, `/game/characters/${entry.id}`)}
      className="group flex flex-col overflow-hidden border border-zinc-800 transition-colors hover:border-zinc-600"
    >
      {/* 立ち絵プレースホルダ（public/game/characters/ の画像に差し替え） */}
      <div className="flex aspect-3/4 items-center justify-center bg-zinc-900 text-sm text-zinc-600">
        {entry.reading}
      </div>
      <div className="p-4">
        <p className="text-xs tracking-[0.2em] text-zinc-500">{content.role}</p>
        <p className="mt-1 text-lg font-bold text-zinc-100">{content.name}</p>
      </div>
    </Link>
  );
}
