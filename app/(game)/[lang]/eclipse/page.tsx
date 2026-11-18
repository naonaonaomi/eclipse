import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { gameSite } from "@/lib/constants/eclipse-site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import Hero from "@/components/eclipse/0_hero/Hero";
import News from "@/components/eclipse/1_news/News";
import System from "@/components/eclipse/2_system/System";
import Movie from "@/components/eclipse/3_movie/Movie";
import About from "@/components/eclipse/4_about/About";
import Characters from "@/components/eclipse/5_characters/Characters";
import Products from "@/components/eclipse/6_products/Products";
import KeepOutTape from "@/components/eclipse/common/decorations/KeepOutTape";
import Footer from "@/components/eclipse/footer/Footer";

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
    <>
      <Hero locale={lang} dict={dict} />
      <News dict={{ news: dict.news }} />
      <System dict={dict} />
      <Movie />
      <About dict={{ about: dict.about }} />
      <KeepOutTape />
      <Characters />
      <Products />
      <Footer />
    </>
  );
}
