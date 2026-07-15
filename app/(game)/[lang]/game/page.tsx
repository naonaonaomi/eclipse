import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGameContent } from "@/lib/game/content";
import { gameSite } from "@/lib/game/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import CharactersSection from "./_components/CharactersSection";
import DlcSection from "./_components/DlcSection";
import Hero from "./_components/Hero";
import MovieSection from "./_components/MovieSection";
import NewsSection from "./_components/NewsSection";
import ProductsSection from "./_components/ProductsSection";
import StorySection from "./_components/StorySection";
import SupportSection from "./_components/SupportSection";
import SystemSection from "./_components/SystemSection";

export async function generateMetadata(
  props: PageProps<"/[lang]/game">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);

  return {
    title: `${gameSite.title} ${dict.hero.subtitle}`,
  };
}

// 作品1：架空ゲーム公式サイトのトップ。各セクションは _components に置いている
export default async function GameSite(props: PageProps<"/[lang]/game">) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);

  return (
    <div className="bg-zinc-950">
      <Hero locale={lang} dict={dict} />
      <DlcSection locale={lang} dict={dict} content={content} />
      <NewsSection locale={lang} dict={dict} content={content} />
      <SystemSection locale={lang} dict={dict} content={content} />
      <MovieSection locale={lang} dict={dict} content={content} />
      <StorySection locale={lang} dict={dict} content={content} />
      <CharactersSection locale={lang} dict={dict} content={content} />
      <ProductsSection locale={lang} dict={dict} content={content} />
      <SupportSection dict={dict} content={content} />
    </div>
  );
}
