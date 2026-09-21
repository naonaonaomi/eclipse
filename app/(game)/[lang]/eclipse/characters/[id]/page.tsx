import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCharacterEntry, getCharacterIds } from "@/lib/eclipse/characters/data";
import { getGameContent } from "@/lib/eclipse/content";
import { gameSite } from "@/lib/eclipse/shared/site";
import { isLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/routing";

// 全ロケール × 全キャラをビルド時に静的生成する
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getCharacterIds().map((id) => ({ lang, id })),
  );
}

export async function generateMetadata(
  props: PageProps<"/[lang]/eclipse/characters/[id]">,
): Promise<Metadata> {
  const { lang, id } = await props.params;
  if (!isLocale(lang)) return {};

  const content = await getGameContent(lang);
  const character = content.characters[id];
  if (!character) return {};

  return {
    title: `${character.name} | ${gameSite.title}`,
    description: character.catchphrase,
  };
}

// /[lang]/eclipse/characters/[id]：キャラクター個別
export default async function CharacterPage(
  props: PageProps<"/[lang]/eclipse/characters/[id]">,
) {
  const { lang, id } = await props.params;

  if (!isLocale(lang)) notFound();

  const entry = getCharacterEntry(id);
  if (!entry) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);
  const character = content.characters[id];

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2">
        {/* 立ち絵プレースホルダ（public/eclipse/characters/ の画像に差し替え） */}
        <div className="flex aspect-3/4 items-center justify-center bg-ink-100 text-sm text-ink-500">
          {entry.reading}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs tracking-[0.3em] text-ink-500">
            {character.role}
          </p>
          <h1 className="mt-4 text-4xl font-bold text-ink-900">
            {character.name}
          </h1>
          <p className="mt-2 text-sm tracking-[0.2em] text-ink-500">
            {entry.reading}
          </p>

          {/* RTL でも内側に線が来るよう border-s / ps を使う */}
          <p className="mt-8 border-s-2 border-ink-300 ps-4 text-lg text-ink-700">
            {character.catchphrase}
          </p>

          <div className="mt-8 space-y-4 leading-loose text-ink-600">
            {character.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-8 text-sm text-ink-500">{character.cv}</p>
        </div>
      </div>

      <Link
        href={localePath(lang, "/eclipse/characters")}
        className="mt-16 inline-block border border-ink-300 px-8 py-3 text-sm text-ink-700 transition-colors hover:border-primary-400"
      >
        {dict.characters.backToList}
      </Link>
    </div>
  );
}
