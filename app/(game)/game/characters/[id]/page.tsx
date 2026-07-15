import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCharacter, getCharacterIds } from "@/lib/game/characters";

// ビルド時に全キャラのページを静的生成する
export function generateStaticParams() {
  return getCharacterIds().map((id) => ({ id }));
}

export async function generateMetadata(
  props: PageProps<"/game/characters/[id]">,
): Promise<Metadata> {
  const { id } = await props.params;
  const character = getCharacter(id);
  if (!character) return {};

  return {
    title: `${character.name} | ECLIPSE 公式サイト`,
    description: character.catchphrase,
  };
}

// /game/characters/[id]：キャラクター個別
export default async function CharacterPage(
  props: PageProps<"/game/characters/[id]">,
) {
  const { id } = await props.params;
  const character = getCharacter(id);

  if (!character) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2">
        {/* 立ち絵プレースホルダ（public/game/characters/ の画像に差し替え） */}
        <div className="flex aspect-3/4 items-center justify-center bg-zinc-900 text-sm text-zinc-600">
          {character.reading}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs tracking-[0.3em] text-zinc-500">
            {character.role}
          </p>
          <h1 className="mt-4 text-4xl font-bold text-zinc-100">
            {character.name}
          </h1>
          <p className="mt-2 text-sm tracking-[0.2em] text-zinc-500">
            {character.reading}
          </p>

          <p className="mt-8 border-l-2 border-zinc-700 pl-4 text-lg text-zinc-300">
            {character.catchphrase}
          </p>

          <div className="mt-8 space-y-4 leading-loose text-zinc-400">
            {character.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-8 text-sm text-zinc-500">{character.cv}</p>
        </div>
      </div>

      <Link
        href="/game/characters"
        className="mt-16 inline-block border border-zinc-700 px-8 py-3 text-sm text-zinc-300 transition-colors hover:border-zinc-400"
      >
        ← キャラクター一覧へ
      </Link>
    </div>
  );
}
