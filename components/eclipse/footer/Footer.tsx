// サイト最下部の共通フッター。文言はすべて仮置き

import { gameSite } from "@/lib/constants/eclipse-site";
import TopButton from "./TopButton";

// 規約などの項目。遷移先のページは未実装なので名前だけ持つ
const footerItems = ["利用規約", "プライバシーポリシー", "特定商取引法に基づく表記", "動画・配信ガイドライン", "サポート", "お問い合わせ"];

// 権利表記と注意書き
const notices = [
  "本サイトに掲載されている画像・映像・文章は開発中のものです。実際の製品とは異なる場合があります",
  "記載されている会社名・製品名は、各社の商標または登録商標です",
  "本作品はフィクションです。実在の人物・団体・事件とは一切関係ありません",
];

export default function Footer() {
  return (
    <footer className="border-t border-black/15 bg-white px-[var(--gutter)] py-[10.26vw] leading-[normal] text-black desktop:py-[3.13vw]">
      <div className="flex items-start justify-between">
        {/* タイトルロゴ */}
        <p className="text-[8.21vw] leading-none font-bold tracking-[.12em] desktop:text-[2.08vw]">{gameSite.title}</p>

        {/* TOPへ戻るボタン */}
        <TopButton />
      </div>

      {/* 発売情報 */}
      <p className="mt-[3.08vw] text-[3.08vw] font-bold tracking-[.08em] desktop:mt-[.83vw] desktop:text-[.83vw]">
        2026年冬 発売予定 / 対応機種：未定 / ジャンル：サイバーパンクアクションRPG
      </p>

      {/* 規約などの項目 */}
      <ul className="mt-[8.21vw] flex flex-wrap gap-x-[6.15vw] gap-y-[3.08vw] text-[3.08vw] font-bold desktop:mt-[2.08vw] desktop:gap-x-[2.08vw] desktop:gap-y-[.63vw] desktop:text-[.83vw]">
        {footerItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {/* 注意書き */}
      <ul className="mt-[8.21vw] flex flex-col gap-[1.54vw] text-[2.56vw] leading-[1.6] opacity-70 desktop:mt-[2.08vw] desktop:gap-[.31vw] desktop:text-[.68vw]">
        {notices.map((notice) => (
          <li key={notice}>※ {notice}</li>
        ))}
      </ul>

      {/* 著作権表示 */}
      <p className="mt-[8.21vw] border-t border-black/15 pt-[5.13vw] text-[2.56vw] tracking-[.08em] desktop:mt-[2.08vw] desktop:pt-[1.25vw] desktop:text-[.68vw]">
        <small className="text-[length:inherit]">{gameSite.copyright} All Rights Reserved.</small>
      </p>
    </footer>
  );
}
