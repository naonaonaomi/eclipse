import SectionHeading from "@/components/eclipse/SectionHeading";
import type { GameContent } from "@/lib/eclipse/content/types";
import { faqIds, seriesEntries, specs } from "@/lib/eclipse/support/data";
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
          <h3 className="text-sm tracking-[0.3em] text-black">
            {dict.support.faqTitle}
          </h3>
          <dl className="mt-6 space-y-6">
            {faqIds.map((id) => (
              <div key={id} className="border-b border-black/20 pb-6">
                <dt className="font-bold text-black">
                  Q. {support.faqs[id].question}
                </dt>
                <dd className="mt-2 text-sm text-black">
                  A. {support.faqs[id].answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0">
          <h3 className="text-sm tracking-[0.3em] text-black">
            {dict.support.specsTitle}
          </h3>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[28rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-black/20 text-start text-black">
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
                  <tr key={spec.id} className="border-b border-black/20">
                    <th className="py-3 text-start font-normal text-black">
                      {support.specLabels[spec.id]}
                    </th>
                    <td className="py-3 text-black">{spec.minimum}</td>
                    <td className="py-3 text-black">{spec.recommended}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-12 text-sm tracking-[0.3em] text-black">
            {dict.support.seriesTitle}
          </h3>
          <ul className="mt-6 space-y-3 text-sm">
            {seriesEntries.map((entry) => (
              <li key={entry.id}>
                <a
                  href={entry.href}
                  className="flex items-center gap-4 text-black transition-colors hover:text-black"
                >
                  <span className="text-black">{entry.releaseYear}</span>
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
