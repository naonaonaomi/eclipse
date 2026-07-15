import SectionHeading from "@/components/game/SectionHeading";
import type { GameContent } from "@/lib/game/content/types";
import { faqIds, seriesEntries, specs } from "@/lib/game/support";
import type { Dictionary } from "@/lib/i18n/types";

// SUPPORT：FAQ・動作環境・過去シリーズへのリンク（more先のページは持たない）
type Props = {
  dict: Dictionary;
  content: GameContent;
};

export default function SupportSection({ dict, content }: Props) {
  const { support } = content;

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        title={dict.sections.support.title}
        caption={dict.sections.support.caption}
      />

      {/* min-w-0 が無いとグリッド項目が min-width:auto のままになり、
          下の表の min-w-[28rem] に押し広げられて横スクロールが出る */}
      <div className="mt-12 grid gap-16 lg:grid-cols-2">
        <div className="min-w-0">
          <h3 className="text-sm tracking-[0.3em] text-zinc-500">
            {dict.support.faqTitle}
          </h3>
          <dl className="mt-6 space-y-6">
            {faqIds.map((id) => (
              <div key={id} className="border-b border-zinc-800 pb-6">
                <dt className="font-bold text-zinc-200">
                  Q. {support.faqs[id].question}
                </dt>
                <dd className="mt-2 text-sm text-zinc-400">
                  A. {support.faqs[id].answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0">
          <h3 className="text-sm tracking-[0.3em] text-zinc-500">
            {dict.support.specsTitle}
          </h3>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[28rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-start text-zinc-500">
                  <th className="py-3 font-normal"></th>
                  <th className="py-3 font-normal">
                    {dict.support.specsMinimum}
                  </th>
                  <th className="py-3 font-normal">
                    {dict.support.specsRecommended}
                  </th>
                </tr>
              </thead>
              <tbody>
                {specs.map((spec) => (
                  <tr key={spec.id} className="border-b border-zinc-800">
                    <th className="py-3 text-start font-normal text-zinc-500">
                      {support.specLabels[spec.id]}
                    </th>
                    <td className="py-3 text-zinc-400">{spec.minimum}</td>
                    <td className="py-3 text-zinc-300">{spec.recommended}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-12 text-sm tracking-[0.3em] text-zinc-500">
            {dict.support.seriesTitle}
          </h3>
          <ul className="mt-6 space-y-3 text-sm">
            {seriesEntries.map((entry) => (
              <li key={entry.id}>
                <a
                  href={entry.href}
                  className="flex items-center gap-4 text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  <span className="text-zinc-600">{entry.releaseYear}</span>
                  {support.seriesTitles[entry.id]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
