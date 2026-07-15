import SectionHeading from "@/components/game/SectionHeading";
import { getSystems } from "@/lib/game/systems";

// SYSTEM：バトル・育成・探索を横並びで概観
export default function SystemSection() {
  const systems = getSystems();

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        title="SYSTEM"
        japanese="ゲームシステム"
        moreLink="/game/system"
      />

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {systems.map((system) => (
          <article key={system.id} className="border border-zinc-800">
            {/* スクショプレースホルダ（public/game/system/ の画像に差し替え） */}
            <div className="flex aspect-video items-center justify-center bg-zinc-900 text-sm text-zinc-600">
              {system.title}
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-zinc-100">
                {system.heading}
              </h3>
              <p className="mt-3 text-sm text-zinc-400">
                {system.description[0]}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
