// 製品ページの本体。機種の選択と商品のカードをまとめたPRODUCTSセクション

"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import NewsViewer, { preloadNewsViewerImage } from "@/components/1_news/parts/NewsViewer";
import MovieViewer, { preloadMovieViewerImage } from "@/components/3_movie/MovieViewer";
import GridBackdrop from "@/components/common/decorations/GridBackdrop";
import PanelDivider from "@/components/common/decorations/PanelDivider";
import MovieThumbnail from "@/components/common/media/MovieThumbnail";
import RiseIn from "@/components/common/section/RiseIn";
import SectionTitle from "@/components/common/section/SectionTitle";
import { newsImage, type NewsItem } from "@/lib/constants/news";
import type { Product } from "@/lib/constants/products";
import { platformLogos } from "@/lib/constants/site";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import BuyButton from "./parts/BuyButton";
import CardBackdrop from "./parts/CardBackdrop";
import GroupHeading from "./parts/GroupHeading";
import PlatformSelect, { type PlatformName } from "./parts/PlatformSelect";
import Price from "./parts/Price";
import ProductImage, { preloadProductImage } from "./parts/ProductImage";

// 小さな札の形
const tagBase = "inline-flex h-[6.67vw] items-center text-[3.08vw] font-bold tracking-[.06em] desktop:h-[1.81vw] desktop:text-[.83vw]";

export default function Products({ dict, products }: {
  dict: Pick<Dictionary, "products" | "news" | "movie">;
  products: readonly Product[]; // 配信日を付けた商品の一覧
}) {
  const text = dict.products;
  const [platform, setPlatform] = useState<PlatformName | null>(null); // 選択中の機種。選ぶ前は null
  const [viewed, setViewed] = useState<NewsItem>();                    // 拡大している記事。閉じているときは undefined
  const [played, setPlayed] = useState<NewsItem>();                    // ビューアーで開いている動画の記事。閉じているときは undefined

  const game = products.filter((product) => product.kind === "game");
  const stories = products.filter((product) => product.kind === "story");
  const releasedStories = stories.filter((product) => product.released);  // 配信済みの追加ストーリー
  const upcomingStories = stories.filter((product) => !product.released); // 配信予定の追加ストーリー
  const cosmetics = products.filter((product) => product.kind === "cosmetic").sort((a, b) => Number(a.price > 0) - Number(b.price > 0));

  // ゲーム本編の画像は、機種を選ぶ前に読み込んでおく
  game.forEach((product) => product.image && preloadProductImage(product.image));

  // 選択中の機種の色
  const tint = platformLogos.find((logo) => logo.name === platform)?.color;

  // 商品ごとの購入ボタン
  const buyButton = (product: Product, label?: string) => platform && (
    <BuyButton
      name={text.items[product.slug].name}
      platform={platform}
      label={label}
      text={text}
    />
  );

  // 商品の種類の札。黒い平行四辺形
  const typeTag = (label: string) => (
    <span
      className={`${tagBase} bg-black px-[4.1vw] text-lime [--cut:2.05vw] [clip-path:polygon(var(--cut)_0,100%_0,calc(100%_-_var(--cut))_100%,0_100%)]
        desktop:px-[1.11vw] desktop:[--cut:.56vw]`}
    >
      {label}
    </span>
  );

  // 商品の種類の札と販売中の札。配信前は配信予定の札。状態の札は下線だけで示す
  const statusTag = (product: Product) => {
    if (!product.released) return <span className={`${tagBase} border-b border-dashed border-black`}>{text.upcoming}</span>;

    return (
      <>
        {typeTag(product.kind === "game" ? text.game.subheading : text.dlc.heading)}
        <span className={`${tagBase} border-b-[length:var(--line-2)] border-black`}>{text.onSale}</span>
      </>
    );
  };

  // 追加ストーリーのカード
  const storyCard = (product: Product) => (
    <article
      key={product.slug}
      className="relative p-[6.15vw] desktop:flex desktop:gap-[2.5vw] desktop:p-[2.78vw]"
    >
      {/* 下地 */}
      <CardBackdrop tinted={product.released} />

      {/* トレーラーのサムネイル */}
      {product.trailer?.movie && (
        <button
          className="group relative block w-full cursor-pointer desktop:w-[32.64vw] desktop:flex-none desktop:self-start"
          type="button"
          onClick={() => setPlayed(product.trailer)}
          onPointerEnter={() => product.trailer && preloadMovieViewerImage(product.trailer)}
          onFocus={() => product.trailer && preloadMovieViewerImage(product.trailer)}
          aria-label={text.trailer}
        >
          <MovieThumbnail
            src={newsImage(product.trailer.id)}
            duration={product.trailer.movie}
            sizes="(min-width: 761px) 33vw, 90vw"
            framed={false}
          />
        </button>
      )}

      <div className="relative mt-[5.13vw] flex flex-1 flex-col desktop:mt-0">
        {/* 商品の種類 */}
        <p className="flex flex-wrap gap-[2.05vw] desktop:gap-[.56vw]">
          {!product.released && typeTag(text.dlc.heading)}
          {statusTag(product)}
        </p>

        {/* 商品名とひとこと */}
        <h4
          className="mt-[4.1vw] font-eclipse-title text-[8.72vw] leading-[1.15] font-bold tracking-[.02em]
            desktop:mt-[1.25vw] desktop:text-[2.36vw]"
        >
          {text.items[product.slug].name}
        </h4>
        <p className="mt-[2.05vw] text-[4.1vw] leading-[1.7] desktop:mt-[.56vw] desktop:text-[1.18vw]">
          {text.items[product.slug].description}
        </p>

        {/* 配信日 */}
        {product.released && (
          <p className="mt-[3.08vw] text-[4.87vw] font-bold tracking-[.04em] desktop:mt-[.83vw] desktop:text-[1.32vw]">
            {text.availableSince.replace("{date}", product.date)}
          </p>
        )}

        {/* 価格と案内 */}
        <div
          className="mt-[6.15vw] flex flex-col gap-[4.1vw]
            desktop:mt-auto desktop:flex-row desktop:items-end desktop:justify-between desktop:gap-[1.67vw] desktop:pt-[1.67vw]"
        >
          <Price
            price={product.price}
            priceText={product.priceText}
            text={text}
          />
          <div className="desktop:w-[24.03vw]">
            {/* 詳細のリンクか購入ボタン */}
            {product.released ? buyButton(product) : (
              <button
                className="group relative flex h-[12.31vw] min-h-[44px] w-full cursor-pointer items-center justify-center bg-black
                  px-[10.26vw] text-[3.85vw] font-bold tracking-[.08em] text-white cut-corners [--cut:2.56vw]
                  transition-colors duration-200 hover:bg-[color-mix(in_srgb,var(--color-black)_80%,var(--color-white))]
                  motion-reduce:transition-none
                  desktop:h-[3.33vw] desktop:px-[2.78vw] desktop:text-[1.11vw] desktop:[--cut:.83vw]"
                type="button"
                onClick={() => setViewed(product.news)}
                onPointerEnter={() => product.news && preloadNewsViewerImage(product.news)}
                onFocus={() => product.news && preloadNewsViewerImage(product.news)}
              >
                <span className="group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-current">
                  {text.details}
                </span>
                <span
                  className="right-triangle absolute right-[4.66vw] h-[3.33vw] desktop:right-[1.26vw] desktop:h-[.9vw]"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );

  return (
    // 上下の余白は、区切りの高さ分。下は黒い余白を足す
    <section
      className="relative mt-[5.38vw] mb-[15.64vw] bg-white pt-[10.26vw] pb-[12.82vw] leading-[normal] text-black
        desktop:mt-[3.44vw] desktop:mb-[6.77vw] desktop:flex-1 desktop:pt-[4.17vw] desktop:pb-[5.21vw]"
      id="products"
      aria-labelledby="products-heading"
    >
      {/* 背景の方眼 */}
      <GridBackdrop fade={platform === null ? "center" : "none"} />

      {/* 上の区切り */}
      <PanelDivider
        inverted
        grid
      />

      {/* 見出し */}
      <SectionTitle
        id="products-heading"
        title="PRODUCTS"
        width={{ mobile: "74.47vw", desktop: "29.1vw" }}
        compact
      >
        <p className="text-[2.82vw] leading-[1.7] whitespace-nowrap text-black/70 desktop:w-[48vw] desktop:text-right desktop:text-[.73vw]">
          {text.portfolioNotice}
        </p>
      </SectionTitle>

      {/* 機種の選択と商品のカード */}
      <div
        className="relative mt-[2.05vw] px-[var(--gutter-wide)] desktop:mt-[2.08vw]"
        style={{ "--tint": tint } as CSSProperties}
      >
        {/* 機種の選択 */}
        <RiseIn>
          <PlatformSelect
            value={platform}
            onChange={(name) => setPlatform((current) => (current === name ? null : name))}
            label={text.platformLabel}
          />
        </RiseIn>

        {/* 商品の一覧 */}
        {platform && (
          <div
            key={platform}
            className="px-[2.56vw] pb-[10.26vw] desktop:px-0 desktop:pb-[3.33vw]"
          >
            {/* ゲーム本編 */}
            <RiseIn>
              <section
                className="mt-[10.26vw] desktop:mt-[3.33vw]"
                aria-labelledby="products-game-heading"
              >
                <GroupHeading
                  id="products-game-heading"
                  heading={text.game.heading}
                  subheading={text.game.subheading}
                />

                {game.map((product) => (
                  <article
                    key={product.slug}
                    className="relative mt-[5.13vw] p-[6.15vw] desktop:mt-[2.22vw] desktop:flex desktop:gap-[2.5vw] desktop:p-[2.78vw]"
                  >
                    {/* 下地 */}
                    <CardBackdrop />

                    {/* キービジュアル */}
                    <ProductImage
                      src={product.image}
                      className="aspect-[350/195] desktop:aspect-auto desktop:min-h-[21.39vw] desktop:w-[32.64vw] desktop:flex-none"
                    />

                    <div className="relative mt-[5.13vw] flex flex-1 flex-col desktop:mt-0">
                      {/* 商品の種類 */}
                      <p className="flex flex-wrap gap-[2.05vw] desktop:gap-[.56vw]">{statusTag(product)}</p>

                      {/* 商品名のロゴ */}
                      <h4 className="mt-[4.1vw] desktop:mt-[1.67vw]">
                        <Image
                          src="/logo/black.png"
                          alt={text.items[product.slug].name.replace("\n", " ")}
                          width={2021}
                          height={410}
                          sizes="(min-width: 761px) 31vw, 72vw"
                          className="w-full desktop:w-[31.25vw]"
                        />
                      </h4>

                      {/* 価格と購入ボタン */}
                      <div
                        className="mt-[6.15vw] flex flex-col gap-[4.1vw]
                          desktop:mt-auto desktop:flex-row desktop:items-end desktop:justify-between
                          desktop:gap-[1.67vw] desktop:pt-[1.67vw]"
                      >
                        <Price
                          price={product.price}
                          priceText={product.priceText}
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
            </RiseIn>

            {/* 追加コンテンツ */}
            <RiseIn>
              <section
                className="mt-[20.51vw] desktop:mt-[6.67vw]"
                aria-labelledby="products-dlc-heading"
              >
                <GroupHeading
                  id="products-dlc-heading"
                  heading={text.dlc.heading}
                  subheading={text.dlc.subheading}
                >
                  <p className="ml-[2.05vw] text-[3.33vw] leading-[1.7] desktop:ml-0 desktop:text-[.97vw]">{text.dlc.note}</p>
                </GroupHeading>

                {/* 外観DLC */}
                <ul className="mt-[5.13vw] grid gap-[10.26vw] desktop:mt-[2.22vw] desktop:grid-cols-2 desktop:gap-[3.33vw]">
                  {cosmetics.map((product) => (
                    <li
                      key={product.slug}
                      className="relative flex flex-col p-[6.15vw] desktop:p-[2.36vw]"
                    >
                      {/* 下地 */}
                      <CardBackdrop />

                      {/* 外観のプレビュー */}
                      <ProductImage
                        src={product.image}
                        className="aspect-[16/9]"
                      />

                      <div className="relative mt-[4.1vw] flex flex-1 flex-col desktop:mt-[1.67vw]">
                        {/* 商品の種類 */}
                        <p className="flex flex-wrap gap-[2.05vw] desktop:gap-[.56vw]">
                          {statusTag(product)}
                        </p>

                        {/* 商品名と収録内容 */}
                        <h4
                          className="mt-[3.59vw] font-eclipse-title text-[6.15vw] leading-[1.2] font-bold tracking-[.02em]
                            desktop:mt-[.97vw] desktop:text-[1.39vw]"
                        >
                          {text.items[product.slug].name}
                        </h4>
                        <p className="mt-[1.54vw] text-[3.85vw] leading-[1.6] desktop:mt-[.42vw] desktop:text-[1.04vw]">
                          {text.items[product.slug].description}
                        </p>

                        {/* 価格 */}
                        <div className="mt-[5.13vw] desktop:mt-auto desktop:pt-[1.39vw]">
                          <Price
                            price={product.price}
                            priceText={product.priceText}
                            text={text}
                          />
                        </div>

                        {/* 購入ボタン */}
                        <div className="mt-[4.1vw] desktop:mt-[1.11vw]">{buyButton(product)}</div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* 配信済みの追加ストーリー */}
                {releasedStories.length > 0 && (
                  <div className="mt-[10.26vw] grid gap-[10.26vw] desktop:mt-[3.33vw] desktop:gap-[3.33vw]">
                    {releasedStories.map(storyCard)}
                  </div>
                )}
              </section>
            </RiseIn>

            {/* 配信予定 */}
            {upcomingStories.length > 0 && (
              <RiseIn>
                <section
                  className="mt-[20.51vw] desktop:mt-[6.67vw]"
                  aria-labelledby="products-coming-soon-heading"
                >
                  <GroupHeading
                    id="products-coming-soon-heading"
                    heading={text.comingSoon.heading}
                    subheading={text.comingSoon.subheading}
                    subheadingDesktopOnly
                  >
                    {/* 配信予定日 */}
                    {upcomingStories.map((product) => (
                      <p
                        key={product.slug}
                        className="relative mt-[2.05vw] ml-[2.05vw] self-start px-[4.62vw] py-[1.54vw] text-[3.08vw] leading-none font-bold
                          tracking-[.06em] before:absolute before:inset-y-0 before:left-0 before:w-[1.54vw] before:border-y
                          before:border-l before:border-black after:absolute after:inset-y-0 after:right-0 after:w-[1.54vw]
                          after:border-y after:border-r after:border-black
                          desktop:mt-0 desktop:ml-0 desktop:self-auto desktop:px-[1.25vw] desktop:py-[.42vw] desktop:text-[1.04vw]
                          desktop:before:w-[.42vw] desktop:after:w-[.42vw]"
                      >
                        {/* 日付だけ大きく出す */}
                        {text.upcomingOn.split("{date}")[0]}
                        <span className="text-[4.36vw] desktop:text-[1.53vw]">{product.longDate}</span>
                        {text.upcomingOn.split("{date}")[1]}
                      </p>
                    ))}
                  </GroupHeading>

                  <div className="mt-[5.13vw] grid gap-[10.26vw] desktop:mt-[2.22vw] desktop:gap-[3.33vw]">
                    {upcomingStories.map(storyCard)}
                  </div>
                </section>
              </RiseIn>
            )}
          </div>
        )}
      </div>

      {/* 記事の拡大表示 */}
      <NewsViewer
        item={viewed}
        dict={dict}
        onClose={() => setViewed(undefined)}
      />

      {/* 動画の拡大表示 */}
      <MovieViewer
        item={played}
        dict={dict}
        onClose={() => setPlayed(undefined)}
      />

      {/* 下の区切り */}
      <PanelDivider
        flip
        inverted
        grid
      />
    </section>
  );
}
