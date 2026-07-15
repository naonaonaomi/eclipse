import Link from "next/link";
import SectionHeading from "@/components/game/SectionHeading";
import type { GameContent } from "@/lib/game/content/types";
import { getProducts } from "@/lib/game/products";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/routing";
import type { Dictionary } from "@/lib/i18n/types";

// PRODUCTS：エディションを並べて購入導線へ
type Props = {
  locale: Locale;
  dict: Dictionary;
  content: GameContent;
};

export default function ProductsSection({ locale, dict, content }: Props) {
  const entries = getProducts();

  return (
    <section className="bg-zinc-900">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          title={dict.sections.products.title}
          caption={dict.sections.products.caption}
          moreLink={localePath(locale, "/game/products")}
          moreLabel={dict.common.more}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {entries.map((entry) => {
            const product = content.products[entry.id];

            return (
              <article
                key={entry.id}
                className={`flex flex-col border p-8 ${
                  entry.recommended ? "border-zinc-400" : "border-zinc-800"
                }`}
              >
                {entry.recommended && (
                  <span className="w-fit bg-zinc-100 px-3 py-1 text-xs font-bold text-zinc-950">
                    {dict.products.recommended}
                  </span>
                )}
                <h3 className="mt-4 text-xl font-bold text-zinc-100">
                  {product.edition}
                </h3>
                <p className="mt-2 text-2xl font-bold text-zinc-100">
                  {product.price}
                </p>
                <p className="mt-4 text-sm text-zinc-500">{product.summary}</p>

                <ul className="mt-6 space-y-2 text-sm text-zinc-400">
                  {product.contents.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-zinc-600">-</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href={localePath(locale, "/game/products")}
                  className="mt-8 border border-zinc-600 py-3 text-center text-sm font-bold tracking-[0.2em] text-zinc-100 transition-colors hover:border-zinc-300"
                >
                  {dict.products.viewDetails}
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
