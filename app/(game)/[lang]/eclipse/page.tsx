import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGameContent } from "@/lib/eclipse/content";
import { gameSite } from "@/lib/eclipse/shared/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import CharactersSection from "@/components/eclipse/home/6_characters/CharactersSection";
import DlcSection from "@/components/eclipse/home/1_dlc/DlcSection";
import Hero from "@/components/eclipse/home/0_hero/Hero";
import MovieSection from "@/components/eclipse/home/4_movie/MovieSection";
import NewsSection from "@/components/eclipse/home/2_news/NewsSection";
import ProductsSection from "@/components/eclipse/home/7_products/ProductsSection";
import StorySection from "@/components/eclipse/home/5_story/StorySection";
import SupportSection from "@/components/eclipse/home/8_support/SupportSection";
import SystemSection from "@/components/eclipse/home/3_system/SystemSection";

export async function generateMetadata(
  props: PageProps<"/[lang]/eclipse">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);

  return {
    title: `${gameSite.title} ${dict.hero.subtitle}`,
  };
}

// 作品1：架空ゲーム公式サイトのトップ。各セクションは components/eclipse/home 配下に置いている
export default async function GameSite(props: PageProps<"/[lang]/eclipse">) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);

  return (
    <div className="bg-ink-50">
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
