import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { fillNewsDates, getNewsItems } from "@/lib/constants/news";
import { homePath } from "@/lib/constants/site";
import { isLocale, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { gamePageMetadata } from "@/lib/utils/metadata";
import Hero from "@/components/0_hero/Hero";
import TopNews from "@/components/1_news/TopNews";
import System from "@/components/2_system/System";
import Movie from "@/components/3_movie/Movie";
import About from "@/components/4_about/About";
import Characters from "@/components/5_characters/Characters";
import TopProducts from "@/components/6_products/TopProducts";
import KeepOutTape from "@/components/common/decorations/KeepOutTape";
import Footer from "@/components/footer/Footer";
import Intro from "@/components/0.5_intro/Intro";

export async function generateMetadata(
  props: PageProps<"/[lang]">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);

  return gamePageMetadata({
    locale: lang,
    path: homePath,
    description: dict.meta.description,
    dict,
  });
}

// 架空ゲーム公式サイトのTOPページ
export default async function GameSite(props: PageProps<"/[lang]">) {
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
      <TopNews
        locale={lang}
        dict={{ news: dict.news }}
        newsItems={newsItems}
      />
      <System dict={dict} />
      <Movie
        dict={{ movie: dict.movie, news: dict.news }}
        newsItems={newsItems}
      />
      <KeepOutTape />
      <About dict={{ about: dict.about }} />
      <Characters dict={{ characters: dict.characters, common: dict.common }} />
      <TopProducts
        locale={lang}
        dict={{ products: dict.products }}
      />
      <Footer
        locale={lang}
        dict={{ footer: dict.footer, hero: dict.hero }}
      />
    </>
  );
}
