import Link from "next/link";
import SectionHeading from "@/components/eclipse/SectionHeading";
import type { GameContent } from "@/lib/eclipse/content/types";
import { getProducts } from "@/lib/eclipse/products/data";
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
    <section className="bg-black/4">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          title={dict.sections.products.title}
          caption={dict.sections.products.caption}
          moreLink={localePath(locale, "/eclipse/products")}
          moreLabel={dict.common.more}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {entries.map((entry) => {
            const product = content.products[entry.id];

            return (
              <article
                key={entry.id}
                className={`flex flex-col border p-8 ${
                  entry.recommended ? "border-lime" : "border-black/20"
                }`}
              >
                {entry.recommended && (
                  <span className="w-fit bg-lime px-3 py-1 text-xs font-bold text-black">
                    {dict.products.recommended}
                  </span>
                )}
                <h3 className="mt-4 text-xl font-bold text-black">
                  {product.edition}
                </h3>
                <p className="mt-2 text-2xl font-bold text-black">
                  {product.price}
                </p>
                <p className="mt-4 text-sm text-black">{product.summary}</p>

                <ul className="mt-6 space-y-2 text-sm text-black">
                  {product.contents.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-black">-</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href={localePath(locale, "/eclipse/products")}
                  className="mt-8 border border-lime bg-lime py-3 text-center text-sm font-bold tracking-[0.2em] text-black transition-colors hover:border-lime hover:bg-lime"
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
