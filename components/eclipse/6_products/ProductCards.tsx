// PRODUCTSセクションの中身。機種を選び、本編・追加ストーリー・外観DLCのカードで購入先へ案内する

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { MdOutlineKeyboardArrowRight, MdPlayArrow } from "react-icons/md";
import CornerBrackets from "@/components/eclipse/common/decorations/CornerBrackets";
import type { Product } from "@/lib/constants/eclipse-products";
import { platformLogos } from "@/lib/constants/eclipse-site";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import BuyButton from "./BuyButton";
import PlatformSelect, { type PlatformName } from "./PlatformSelect";

// ページを開いたときに選んでおく機種
const defaultPlatform: PlatformName = "Nintendo Switch 2";

// 購入ボタンのあるカードに敷く、選択中の機種の薄い色
const tintedCard = "relative bg-[color-mix(in_srgb,var(--tint)_var(--wash),transparent)] transition-colors duration-200 motion-reduce:transition-none";

// 小さな札の形と、色の種類
const tagBase = "inline-flex h-[6.67vw] items-center border px-[2.56vw] text-[3.08vw] font-bold tracking-[.06em] desktop:h-[1.81vw] desktop:px-[.69vw] desktop:text-[.83vw]";
const tagColors = {
  ink:  "border-black bg-black text-white", // 商品の種類
  live: "border-lime bg-lime",              // 本編か追加コンテンツか
  sale: "border-black bg-white",            // 販売中
  soon: "border-black",                     // 配信予定
} as const;

// 黒地の案内ボタン
const darkButton = `flex h-[12.31vw] min-h-[44px] w-full cursor-pointer items-center justify-center gap-[1.54vw] bg-black text-[3.85vw] font-bold tracking-[.08em] text-white
  transition-colors duration-200 hover:bg-purple motion-reduce:transition-none desktop:h-[3.33vw] desktop:gap-[.42vw] desktop:text-[1.11vw]`;

// 価格の数字と「税込」
function Price({ price, text }: {
  price: number;
  text: Dictionary["products"];
}) {
  return (
    <p className="flex items-baseline gap-[2.05vw] desktop:gap-[.56vw]">
      <span className="text-[8.21vw] leading-none font-bold desktop:text-[2.22vw]">
        {price === 0 ? text.free : text.price.replace("{price}", price.toLocaleString("en-US"))}
      </span>
      {price > 0 && (
        <span className="text-[3.08vw] opacity-70 desktop:text-[.83vw]">{text.taxIncluded}</span>
      )}
    </p>
  );
}

// 商品の画像。画像がまだない商品は、斜線の枠で置き場所だけを示す
function ProductImage({ src, className }: {
  src?: string;
  className: string; // 大きさと縦横比
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 761px) 33vw, 90vw"
          className="object-cover"
        />
      ) : (
        <div
          className="flex h-full items-center justify-center border border-black/20 bg-[repeating-linear-gradient(-45deg,color-mix(in_srgb,var(--color-black)_10%,transparent)_0_1px,transparent_0_2.05vw)] text-[3.08vw] font-bold tracking-[.12em] text-black/40
            desktop:bg-[repeating-linear-gradient(-45deg,color-mix(in_srgb,var(--color-black)_10%,transparent)_0_1px,transparent_0_.56vw)] desktop:text-[.83vw]"
          aria-hidden="true"
        >
          NO IMAGE
        </div>
      )}
    </div>
  );
}

// 本編・DLCのまとまりの見出し
function GroupHeading({ id, heading, subheading, children }: {
  id: string;
  heading: string;      // 英字の見出し
  subheading: string;   // 見出しの横に出す日本語の名前
  children?: ReactNode; // 右端に添える注意書き
}) {
  return (
    <div className="flex flex-col gap-[2.05vw] desktop:flex-row desktop:items-end desktop:justify-between">
      <h3
        className="flex flex-col desktop:flex-row desktop:items-baseline desktop:gap-[.97vw]"
        id={id}
      >
        <span className="font-eclipse-title text-[8.72vw] leading-none font-bold tracking-[.04em] desktop:text-[1.94vw]">{heading}</span>
        <span className="mt-[1.03vw] text-[3.59vw] font-bold tracking-[.08em] desktop:mt-0 desktop:text-[1.11vw]">{subheading}</span>
      </h3>
      {children}
    </div>
  );
}

export default function ProductCards({ locale, dict, products }: {
  locale: Locale;
  dict: Pick<Dictionary, "products">;
  products: readonly Product[]; // 配信日を付けた商品の一覧
}) {
  const text = dict.products;
  const home = localePath(locale, "/eclipse"); // TOPページ。NEWS・MOVIEへのリンクに使う
  const [platform, setPlatform] = useState<PlatformName>(defaultPlatform); // 選択中の機種。全カードで共有する

  const game = products.filter((product) => product.kind === "game");
  const stories = products.filter((product) => product.kind === "story");
  const cosmetics = products.filter((product) => product.kind === "cosmetic");

  // 選択中の機種の色と、カードの背景に敷く濃さ
  const selected = platformLogos.find((logo) => logo.name === platform);

  // 商品ごとの購入ボタン。label を渡すと、ストアの名前の代わりに出す
  const buyButton = (product: Product, label?: string) => (
    <BuyButton
      name={text.items[product.slug].name}
      platform={platform}
      label={label}
      text={text}
    />
  );

  // 商品の種類の札と販売中の札。配信前は配信予定の札
  const statusTag = (product: Product) => {
    if (!product.released) return <span className={`${tagBase} ${tagColors.soon}`}>{text.upcoming}</span>;

    return (
      <>
        <span className={`${tagBase} ${tagColors.live}`}>{product.kind === "game" ? text.game.subheading : text.dlc.heading}</span>
        <span className={`${tagBase} ${tagColors.sale}`}>{text.onSale}</span>
      </>
    );
  };

  return (
    <div
      className="px-[var(--gutter-wide)]"
      style={{ "--tint": selected?.color, "--wash": selected?.wash } as CSSProperties}
    >
      {/* 機種の選択 */}
      <PlatformSelect
        value={platform}
        onChange={setPlatform}
        label={text.platformLabel}
      />

      {/* 商品の一覧 */}
      <div
        key={platform}
        className="transition-[opacity,translate] duration-700 ease-[var(--speed)] motion-reduce:transition-none starting:translate-y-[6.15vw] starting:opacity-0 desktop:starting:translate-y-[1.25vw]"
      >
        {/* ゲーム本編 */}
        <section
          className="mt-[10.26vw] desktop:mt-[3.33vw]"
          aria-label={text.game.subheading}
        >
          {game.map((product) => (
            <article
              key={product.slug}
              className={`mt-[4.1vw] p-[4.1vw] first:mt-0 desktop:mt-[1.11vw] desktop:flex desktop:gap-[2.5vw] desktop:p-[1.67vw] ${tintedCard}`}
            >
              {/* 四隅のかぎ形 */}
              <CornerBrackets fit />

              {/* キービジュアル */}
              <ProductImage
                src={product.image}
                className="aspect-[350/195] desktop:aspect-auto desktop:min-h-[21.39vw] desktop:w-[32.64vw] desktop:flex-none"
              />

              <div className="mt-[5.13vw] flex flex-1 flex-col desktop:mt-0">
                {/* 商品の種類 */}
                <p className="flex flex-wrap gap-[2.05vw] desktop:gap-[.56vw]">{statusTag(product)}</p>

                {/* 商品名 */}
                <h4 className="mt-[4.1vw] font-eclipse-title text-[6.92vw] leading-[1.2] font-bold tracking-[.02em] whitespace-pre-line desktop:mt-[1.67vw] desktop:text-[2.22vw]">
                  {text.items[product.slug].name}
                </h4>

                {/* 販売の形 */}
                <p className="mt-[3.08vw] text-[3.59vw] leading-[1.7] opacity-80 desktop:mt-[1.11vw] desktop:text-[.97vw]">{text.format}</p>

                {/* 価格と購入ボタン */}
                <div className="mt-[6.15vw] flex flex-col gap-[4.1vw] desktop:mt-auto desktop:flex-row desktop:items-end desktop:justify-between desktop:gap-[1.67vw] desktop:pt-[1.67vw]">
                  <Price
                    price={product.price}
                    text={text}
                  />
                  <div className="flex flex-col gap-[3.08vw] desktop:w-[24.03vw] desktop:gap-[.56vw]">
                    {buyButton(product, text.format)}
                    {buyButton(product, text.physical)}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* 追加コンテンツ */}
        <section
          className="mt-[15.38vw] desktop:mt-[4.86vw]"
          aria-labelledby="products-dlc-heading"
        >
          <GroupHeading
            id="products-dlc-heading"
            heading={text.dlc.heading}
            subheading={text.dlc.subheading}
          >
            <p className="text-[3.33vw] leading-[1.7] desktop:text-[.97vw]">{text.dlc.note}</p>
          </GroupHeading>

          {/* 外観DLC */}
          <ul className="mt-[4.1vw] grid gap-[8.21vw] desktop:mt-[1.11vw] desktop:grid-cols-2 desktop:gap-[2.5vw]">
            {cosmetics.map((product) => (
              <li
                key={product.slug}
                className={`p-[4.1vw] desktop:flex desktop:gap-[1.39vw] desktop:p-[1.39vw] ${tintedCard}`}
              >
                {/* 四隅のかぎ形 */}
                <CornerBrackets fit />

                {/* 外観のプレビュー */}
                <ProductImage
                  src={product.image}
                  className="aspect-[350/156] desktop:aspect-[188/224] desktop:w-[13.06vw] desktop:flex-none desktop:self-start"
                />

                <div className="mt-[4.1vw] flex flex-1 flex-col desktop:mt-0">
                  {/* 商品の種類 */}
                  <p className="flex flex-wrap gap-[2.05vw] desktop:gap-[.56vw]">
                    {statusTag(product)}
                  </p>

                  {/* 商品名と収録内容 */}
                  <h4 className="mt-[3.59vw] font-eclipse-title text-[6.15vw] leading-[1.2] font-bold tracking-[.02em] desktop:mt-[.97vw] desktop:text-[1.39vw]">
                    {text.items[product.slug].name}
                  </h4>
                  <p className="mt-[1.54vw] text-[3.85vw] leading-[1.6] desktop:mt-[.42vw] desktop:text-[1.04vw]">{text.items[product.slug].description}</p>

                  {/* 価格と配信日 */}
                  <div className="mt-[5.13vw] desktop:mt-auto desktop:pt-[1.39vw]">
                    <Price
                      price={product.price}
                      text={text}
                    />
                    <p className="mt-[1.54vw] text-[3.08vw] opacity-80 desktop:mt-[.42vw] desktop:text-[.83vw]">
                      {(product.released ? text.availableSince : text.upcomingOn).replace("{date}", product.released ? product.date : product.longDate)}
                    </p>
                  </div>

                  {/* 購入ボタン */}
                  <div className="mt-[4.1vw] desktop:mt-[1.11vw]">{buyButton(product)}</div>
                </div>
              </li>
            ))}
          </ul>

          {/* 追加ストーリー */}
          {stories.map((product) => (
            <article
              key={product.slug}
              className={`mt-[8.21vw] p-[4.1vw] desktop:mt-[2.5vw] desktop:flex desktop:gap-[2.5vw] desktop:p-[1.67vw] ${product.released ? tintedCard : "border border-black/20"}`}
            >
              {/* 四隅のかぎ形 */}
              {product.released && <CornerBrackets fit />}

              {/* キービジュアル */}
              <ProductImage
                src={product.image}
                className="aspect-[350/218] desktop:aspect-auto desktop:min-h-[16.25vw] desktop:w-[32.64vw] desktop:flex-none"
              />

              <div className="mt-[5.13vw] flex flex-1 flex-col desktop:mt-0">
                {/* 商品の種類 */}
                <p className="flex flex-wrap gap-[2.05vw] desktop:gap-[.56vw]">
                  <span className={`${tagBase} ${tagColors.ink}`}>{text.storyTag}</span>
                  {statusTag(product)}
                </p>

                {/* 商品名とひとこと */}
                <h4 className="mt-[4.1vw] font-eclipse-title text-[8.72vw] leading-[1.15] font-bold tracking-[.02em] desktop:mt-[1.25vw] desktop:text-[2.36vw]">
                  {text.items[product.slug].name}
                </h4>
                <p className="mt-[2.05vw] text-[4.1vw] leading-[1.7] desktop:mt-[.56vw] desktop:text-[1.18vw]">{text.items[product.slug].description}</p>

                {/* 配信日 */}
                <p className="mt-[3.08vw] text-[4.87vw] font-bold tracking-[.04em] desktop:mt-[.83vw] desktop:text-[1.32vw]">
                  {(product.released ? text.availableSince : text.upcomingOn).replace("{date}", product.released ? product.date : product.longDate)}
                </p>

                {/* 価格と案内 */}
                <div className="mt-[6.15vw] flex flex-col gap-[4.1vw] desktop:mt-auto desktop:flex-row desktop:items-end desktop:justify-between desktop:gap-[1.67vw] desktop:pt-[1.67vw]">
                  <Price
                    price={product.price}
                    text={text}
                  />
                  <div className="flex flex-col gap-[3.08vw] desktop:w-[24.03vw] desktop:gap-[.56vw]">
                    {/* 配信前は詳細へ、配信後は購入先へ案内する */}
                    {product.released ? buyButton(product) : (
                      <Link
                        className={darkButton}
                        href={`${home}#news`}
                      >
                        {text.details}
                        <MdOutlineKeyboardArrowRight
                          className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.39vw] desktop:w-[1.39vw]"
                          aria-hidden="true"
                        />
                      </Link>
                    )}

                    {/* トレーラー */}
                    <Link
                      className="flex h-[12.31vw] min-h-[44px] items-center justify-center gap-[1.54vw] border border-black text-[3.85vw] font-bold tracking-[.08em]
                        transition-colors duration-200 hover:bg-black hover:text-white motion-reduce:transition-none desktop:h-[2.78vw] desktop:gap-[.42vw] desktop:border-0 desktop:text-[.97vw] desktop:hover:bg-transparent desktop:hover:text-purple"
                      href={`${home}#movie`}
                    >
                      {text.trailer}
                      <MdPlayArrow
                        className="h-[5.13vw] w-[5.13vw] flex-none desktop:h-[1.25vw] desktop:w-[1.25vw]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
