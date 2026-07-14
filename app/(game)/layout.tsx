import GameHeader from "@/components/game/Header";
import GameFooter from "@/components/game/Footer";

// 架空ゲーム世界（公式サイト＆LP）共通レイアウト
export default function GameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GameHeader />
      <main className="flex-1">{children}</main>
      <GameFooter />
    </>
  );
}
