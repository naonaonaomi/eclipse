import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { gameSite } from "@/lib/constants/eclipse-site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import Hero from "@/components/eclipse/0_hero/Hero";
import News from "@/components/eclipse/1_news/News";
import System from "@/components/eclipse/2_system/System";
import Movie from "@/components/eclipse/3_movie/Movie";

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

// 架空ゲーム公式サイトのトップ。各セクションは components/eclipse 配下に置いている
export default async function GameSite(props: PageProps<"/[lang]/eclipse">) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <div className="bg-white">
      <Hero locale={lang} dict={dict} />
      <News dict={{ news: dict.news }} />
      <System dict={dict} />
      <Movie />
    </div>
  );
}
