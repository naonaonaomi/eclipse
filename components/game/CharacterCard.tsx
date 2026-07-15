import Link from "next/link";
import type { Character } from "@/lib/game/characters";

// トップのCHARACTERSセクションと /game/characters の一覧で共用
type Props = {
  character: Character;
};

export default function CharacterCard({ character }: Props) {
  return (
    <Link
      href={`/game/characters/${character.id}`}
      className="group flex flex-col overflow-hidden border border-zinc-800 transition-colors hover:border-zinc-600"
    >
      {/* 立ち絵プレースホルダ（public/game/characters/ の画像に差し替え） */}
      <div className="flex aspect-3/4 items-center justify-center bg-zinc-900 text-sm text-zinc-600">
        {character.reading}
      </div>
      <div className="p-4">
        <p className="text-xs tracking-[0.2em] text-zinc-500">
          {character.role}
        </p>
        <p className="mt-1 text-lg font-bold text-zinc-100">
          {character.name}
        </p>
      </div>
    </Link>
  );
}
