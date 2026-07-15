import type { Metadata } from "next";
import PageHeading from "@/components/game/PageHeading";
import { getSystems } from "@/lib/game/systems";

export const metadata: Metadata = {
  title: "SYSTEM | ECLIPSE 公式サイト",
  description: "バトル・育成・探索など ECLIPSE のゲームシステム紹介。",
};

// /game/system：ゲームシステム詳細
export default function SystemPage() {
  const systems = getSystems();

  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <PageHeading title="SYSTEM" japanese="ゲームシステム" />

      <div className="mt-16 flex flex-col gap-20">
        {systems.map((system, index) => (
          <section
            key={system.id}
            className="grid items-center gap-10 md:grid-cols-2"
          >
            {/* スクショプレースホルダ。奇数番目は画像を右に置いて交互配置にする */}
            <div
              className={`flex aspect-video items-center justify-center bg-zinc-900 text-sm text-zinc-600 ${
                index % 2 === 1 ? "md:order-2" : ""
              }`}
            >
              {system.title}
            </div>

            <div>
              <p className="text-xs tracking-[0.3em] text-zinc-500">
                {system.title}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-zinc-100">
                {system.heading}
              </h2>
              <div className="mt-6 space-y-4 leading-loose text-zinc-400">
                {system.description.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
