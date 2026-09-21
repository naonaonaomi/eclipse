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
      className="group flex flex-col overflow-hidden border border-ink-200 transition-colors hover:border-primary-400"
    >
      {/* 立ち絵プレースホルダ（public/eclipse/characters/ の画像に差し替え） */}
      <div className="flex aspect-3/4 items-center justify-center bg-ink-100 text-sm text-ink-500">
        {entry.reading}
      </div>
      <div className="p-4">
        <p className="text-xs tracking-[0.2em] text-accent-600">{content.role}</p>
        <p className="mt-1 text-lg font-bold text-ink-900">{content.name}</p>
      </div>
    </Link>
  );
}
