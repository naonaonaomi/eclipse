import Link from "next/link";
import type { CharacterEntry } from "@/lib/eclipse/characters/data";
import type { CharacterContent } from "@/lib/eclipse/content/types";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";

// トップのCHARACTERSセクションと /eclipse/characters の一覧で共用
type Props = {
  locale: Locale;
  entry: CharacterEntry;
  content: CharacterContent;
};

export default function CharacterCard({ locale, entry, content }: Props) {
  return (
    <Link
      href={localePath(locale, `/eclipse/characters/${entry.id}`)}
      className="group flex flex-col overflow-hidden border border-black/20 transition-colors hover:border-lime"
    >
      {/* 立ち絵プレースホルダ（public/eclipse/characters/ の画像に差し替え） */}
      <div className="flex aspect-3/4 items-center justify-center bg-black/4 text-sm text-black">
        {entry.reading}
      </div>
      <div className="p-4">
        <p className="text-xs tracking-[0.2em] text-purple">{content.role}</p>
        <p className="mt-1 text-lg font-bold text-black">{content.name}</p>
      </div>
    </Link>
  );
}
