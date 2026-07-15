import type { Metadata } from "next";
import { gameSite } from "@/lib/game/site";
import CharactersSection from "./_components/CharactersSection";
import DlcSection from "./_components/DlcSection";
import Hero from "./_components/Hero";
import MovieSection from "./_components/MovieSection";
import NewsSection from "./_components/NewsSection";
import ProductsSection from "./_components/ProductsSection";
import StorySection from "./_components/StorySection";
import SupportSection from "./_components/SupportSection";
import SystemSection from "./_components/SystemSection";

export const metadata: Metadata = {
  title: `${gameSite.title} ${gameSite.subtitle} | 公式サイト`,
  description: "架空ゲーム「ECLIPSE」の公式サイト（ポートフォリオ作品）。",
};

// 作品1：架空ゲーム公式サイトのトップ。各セクションは _components に置いている
export default function GameSite() {
  return (
    <div className="bg-zinc-950">
      <Hero />
      <DlcSection />
      <NewsSection />
      <SystemSection />
      <MovieSection />
      <StorySection />
      <CharactersSection />
      <ProductsSection />
      <SupportSection />
    </div>
  );
}
