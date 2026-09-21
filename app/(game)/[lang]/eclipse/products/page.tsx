import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeading from "@/components/eclipse/PageHeading";
import { getGameContent } from "@/lib/eclipse/content";
import { getProducts } from "@/lib/eclipse/products/data";
import { gameSite } from "@/lib/eclipse/shared/site";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(
  props: PageProps<"/[lang]/eclipse/products">,
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return { title: `${dict.sections.products.title} | ${gameSite.title}` };
}

// /[lang]/eclipse/products：商品情報
export default async function ProductsPage(
  props: PageProps<"/[lang]/eclipse/products">,
) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  const [dict, content] = await Promise.all([
    getDictionary(lang),
    getGameContent(lang),
  ]);
  const entries = getProducts();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading
        title={dict.sections.products.title}
        caption={dict.sections.products.caption}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {entries.map((entry) => {
          const product = content.products[entry.id];

          return (
            <article
              key={entry.id}
              className={`flex flex-col border p-8 ${
                entry.recommended ? "border-primary-500" : "border-ink-200"
              }`}
            >
              {entry.recommended && (
                <span className="w-fit bg-primary-500 px-3 py-1 text-xs font-bold text-ink-950">
                  {dict.products.recommended}
                </span>
              )}
              <h2 className="mt-4 text-xl font-bold text-ink-900">
                {product.edition}
              </h2>
              <p className="mt-2 text-2xl font-bold text-ink-900">
                {product.price}
              </p>
              <p className="mt-4 text-sm text-ink-500">{product.summary}</p>

              <ul className="mt-6 space-y-2 text-sm text-ink-600">
                {product.contents.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-ink-500">-</span>
                    {item}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="mt-8 bg-primary-500 py-3 text-sm font-bold tracking-[0.2em] text-ink-900 transition-colors hover:bg-primary-600"
              >
                {dict.products.buy}
              </button>
            </article>
          );
        })}
      </div>

      <p className="mt-12 text-xs text-ink-500">{dict.products.disclaimer}</p>
    </div>
  );
}
