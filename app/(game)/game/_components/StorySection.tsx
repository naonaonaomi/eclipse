import SectionHeading from "@/components/game/SectionHeading";
import { story } from "@/lib/game/story";

// STORY：あらすじの導入だけ見せて続きは別ページへ
export default function StorySection() {
  return (
    <section className="relative overflow-hidden bg-zinc-900">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading title="STORY" japanese="ストーリー" moreLink="/game/story" />

        <div className="mt-12 max-w-2xl">
          <p className="text-2xl font-bold leading-relaxed tracking-wide text-zinc-100 sm:text-3xl">
            {story.catchphrase}
          </p>

          <div className="mt-8 space-y-4 leading-loose text-zinc-400">
            {story.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
