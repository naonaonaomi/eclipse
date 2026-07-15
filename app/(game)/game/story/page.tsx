import type { Metadata } from "next";
import PageHeading from "@/components/game/PageHeading";
import { story } from "@/lib/game/story";

export const metadata: Metadata = {
  title: "STORY | ECLIPSE 公式サイト",
  description: "ECLIPSE のあらすじと世界観。",
};

// /game/story：あらすじ・世界観
export default function StoryPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20">
      <PageHeading title="STORY" japanese="ストーリー" />

      <p className="mt-16 text-2xl font-bold leading-relaxed tracking-wide text-zinc-100 sm:text-3xl">
        {story.catchphrase}
      </p>

      <div className="mt-10 space-y-6 leading-loose text-zinc-400">
        {[...story.intro, ...story.body].map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {/* 世界観の補足 */}
      <section className="mt-24">
        <h2 className="text-sm tracking-[0.3em] text-zinc-500">KEYWORDS</h2>
        <dl className="mt-8 space-y-6">
          {story.terms.map((term) => (
            <div key={term.term} className="border-b border-zinc-800 pb-6">
              <dt className="font-bold text-zinc-200">{term.term}</dt>
              <dd className="mt-2 text-sm text-zinc-400">{term.description}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
