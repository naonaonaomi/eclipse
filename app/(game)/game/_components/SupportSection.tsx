import SectionHeading from "@/components/game/SectionHeading";
import { faqs, seriesTitles, specs } from "@/lib/game/support";

// SUPPORT：FAQ・動作環境・過去シリーズへのリンク（more先のページは持たない）
export default function SupportSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading title="SUPPORT" japanese="サポート" />

      <div className="mt-12 grid gap-16 lg:grid-cols-2">
        <div>
          <h3 className="text-sm tracking-[0.3em] text-zinc-500">FAQ</h3>
          <dl className="mt-6 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-zinc-800 pb-6">
                <dt className="font-bold text-zinc-200">Q. {faq.question}</dt>
                <dd className="mt-2 text-sm text-zinc-400">A. {faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="text-sm tracking-[0.3em] text-zinc-500">動作環境</h3>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[28rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-left text-zinc-500">
                  <th className="py-3 font-normal"></th>
                  <th className="py-3 font-normal">必要環境</th>
                  <th className="py-3 font-normal">推奨環境</th>
                </tr>
              </thead>
              <tbody>
                {specs.map((spec) => (
                  <tr key={spec.label} className="border-b border-zinc-800">
                    <th className="py-3 text-left font-normal text-zinc-500">
                      {spec.label}
                    </th>
                    <td className="py-3 text-zinc-400">{spec.minimum}</td>
                    <td className="py-3 text-zinc-300">{spec.recommended}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-12 text-sm tracking-[0.3em] text-zinc-500">
            SERIES
          </h3>
          <ul className="mt-6 space-y-3 text-sm">
            {seriesTitles.map((title) => (
              <li key={title.title}>
                <a
                  href={title.href}
                  className="flex items-center gap-4 text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  <span className="text-zinc-600">{title.releaseYear}</span>
                  {title.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
