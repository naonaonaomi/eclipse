import type { Metadata } from "next";
import NewsCard from "@/components/game/NewsCard";
import PageHeading from "@/components/game/PageHeading";
import { getNewsList } from "@/lib/game/news";

export const metadata: Metadata = {
  title: "NEWS | ECLIPSE 公式サイト",
  description: "アップデート・イベント・メンテナンスなどの最新情報。",
};

// /game/news：お知らせ一覧
export default function NewsListPage() {
  const posts = getNewsList();

  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <PageHeading title="NEWS" japanese="お知らせ" />

      <div className="mt-10">
        {posts.map((post) => (
          <NewsCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
