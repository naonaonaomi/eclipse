import Link from "next/link";
import SectionHeading from "@/components/game/SectionHeading";
import { getProducts } from "@/lib/game/products";

// PRODUCTS：エディションを並べて購入導線へ
export default function ProductsSection() {
  const products = getProducts();

  return (
    <section className="bg-zinc-900">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading
          title="PRODUCTS"
          japanese="商品情報"
          moreLink="/game/products"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className={`flex flex-col border p-8 ${
                product.recommended ? "border-zinc-400" : "border-zinc-800"
              }`}
            >
              {product.recommended && (
                <span className="w-fit bg-zinc-100 px-3 py-1 text-xs font-bold text-zinc-950">
                  おすすめ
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
                {product.contents.map((content) => (
                  <li key={content} className="flex gap-2">
                    <span className="text-zinc-600">-</span>
                    {content}
                  </li>
                ))}
              </ul>

              <Link
                href="/game/products"
                className="mt-8 border border-zinc-600 py-3 text-center text-sm font-bold tracking-[0.2em] text-zinc-100 transition-colors hover:border-zinc-300"
              >
                詳しく見る
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
