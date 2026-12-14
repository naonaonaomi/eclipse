import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { fillNewsDates, getNewsItems } from "@/lib/constants/news";
import { getProducts } from "@/lib/constants/products";
import { gameSite, productsPath } from "@/lib/constants/site";
import { isLocale, localeMeta } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { gamePageMetadata } from "@/lib/utils/metadata";
import Products from "@/components/6_products/Products";
import Footer from "@/components/footer/Footer";

export async function generateMetadata(
  props: PageProps<"/[lang]/products">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);

  return gamePageMetadata({
    locale: lang,
    path: productsPath,
    pageTitle: dict.products.pageTitle,
    description: dict.meta.productsDescription,
    dict,
  });
}

// 架空ゲーム公式サイトの製品ページ
export default async function ProductsPage(props: PageProps<"/[lang]/products">) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  await connection();
  const newsItems = getNewsItems();

  // 記事の文章に日付を入れる
  const news = { ...dict.news, items: fillNewsDates(dict.news.items, newsItems, localeMeta[lang].base) };

  return (
    <>
      {/* ページの見出し */}
      <h1 className="sr-only">{`${dict.products.pageTitle} | ${gameSite.title} ${dict.hero.subtitle}`}</h1>

      {/* 固定ヘッダーの高さ分の余白。PCではヒーローと同じ高さを確保する */}
      <div className="flex flex-col bg-black pt-[72px] desktop:min-h-[var(--first-view-height)] desktop:pt-[clamp(72px,calc(2.8vw+48px),96px)]">
        <Products
          dict={{ products: dict.products, news }}
          products={getProducts(newsItems, localeMeta[lang].base)}
        />
      </div>
      <Footer
        locale={lang}
        dict={{ footer: dict.footer, hero: dict.hero }}
      />
    </>
  );
}
