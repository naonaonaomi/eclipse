import type { Metadata } from "next";
import PageHeading from "@/components/game/PageHeading";
import { getProducts } from "@/lib/game/products";

export const metadata: Metadata = {
  title: "PRODUCTS | ECLIPSE 公式サイト",
  description: "ECLIPSE の通常版・特典付きエディションの商品情報。",
};

// /game/products：商品情報
export default function ProductsPage() {
  const products = getProducts();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <PageHeading title="PRODUCTS" japanese="商品情報" />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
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
            <h2 className="mt-4 text-xl font-bold text-zinc-100">
              {product.edition}
            </h2>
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

            <button
              type="button"
              className="mt-8 bg-zinc-50 py-3 text-sm font-bold tracking-[0.2em] text-zinc-950 transition-colors hover:bg-zinc-300"
            >
              購入する
            </button>
          </article>
        ))}
      </div>

      <p className="mt-12 text-xs text-zinc-600">
        ※ 架空の商品情報です。購入ボタンは動作しません。
      </p>
    </div>
  );
}
