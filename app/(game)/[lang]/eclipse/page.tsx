import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { fillNewsDates, getNewsItems, getRelease } from "@/lib/constants/eclipse-news";
import { homePath } from "@/lib/constants/eclipse-site";
import { isLocale, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { fillTitle, gamePageMetadata } from "@/lib/utils/eclipse-metadata";
import Hero from "@/components/eclipse/0_hero/Hero";
import News from "@/components/eclipse/1_news/News";
import System from "@/components/eclipse/2_system/System";
import Movie from "@/components/eclipse/3_movie/Movie";
import About from "@/components/eclipse/4_about/About";
import Characters from "@/components/eclipse/5_characters/Characters";
import TopProducts from "@/components/eclipse/6_products/TopProducts";
import KeepOutTape from "@/components/eclipse/common/decorations/KeepOutTape";
import Footer from "@/components/eclipse/footer/Footer";
import Intro from "@/components/eclipse/0.5_intro/Intro";

export async function generateMetadata(
  props: PageProps<"/[lang]/eclipse">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);

  return gamePageMetadata({
    locale: lang,
    path: homePath,
    description: fillTitle(dict.meta.description, dict),
    dict,
  });
}

// 架空ゲーム公式サイトのTOPページ
export default async function GameSite(props: PageProps<"/[lang]/eclipse">) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const loaded = await getDictionary(lang);

  await connection();
  const newsItems = getNewsItems();

  // ニュースの文章に、今日から数えた日付を入れる
  const dict = {
    ...loaded,
    news: { ...loaded.news, items: fillNewsDates(loaded.news.items, newsItems, localeMeta[lang].base) },
  };

  return (
    <>
      <Hero
        locale={lang}
        dict={dict}
        newsItems={newsItems}
      />
      <Intro />
      <News
        dict={{ news: dict.news }}
        newsItems={newsItems}
      />
      <System dict={dict} />
      <Movie dict={{ movie: dict.movie }} />
      <KeepOutTape />
      <About dict={{ about: dict.about }} />
      <Characters dict={{ characters: dict.characters, common: dict.common }} />
      <TopProducts
        locale={lang}
        dict={{ products: dict.products }}
      />
      <Footer
        locale={lang}
        dict={dict}
        release={getRelease(newsItems, localeMeta[lang].base)}
      />
    </>
  );
}
