import PortfolioHeader from "@/components/portfolio/Header";
import PortfolioFooter from "@/components/portfolio/Footer";

// ポートフォリオ世界（TOP・解説・プロフィール）共通レイアウト
export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PortfolioHeader />
      <main className="flex-1">{children}</main>
      <PortfolioFooter />
    </>
  );
}
