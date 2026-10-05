import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { gameSite } from "@/lib/constants/eclipse-site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import Hero from "@/components/eclipse/home/0_hero/Hero";
import News from "@/components/eclipse/home/1_news/News";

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

  const dict = await getDictionary(lang);

  return (
    <div className="bg-white">
      <Hero locale={lang} dict={dict} />
      <News locale={lang} dict={dict} />
    </div>
  );
}
