import NewsCard from "@/components/game/NewsCard";
import SectionHeading from "@/components/game/SectionHeading";
import { getNewsList } from "@/lib/game/news";

// NEWS：最新3件だけ見せて残りは一覧へ
export default function NewsSection() {
  const posts = getNewsList(3);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading title="NEWS" japanese="お知らせ" moreLink="/game/news" />

      <div className="mt-4">
        {posts.map((post) => (
          <NewsCard key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}
