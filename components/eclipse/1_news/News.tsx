// 最新ニュースを横スクロールのカードで見せるNEWSセクション

import { readdirSync } from "node:fs";
import path from "node:path";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import NewsCards from "./NewsCards";

export default function News({ dict }: {
  dict: Dictionary;
}) {
  // public/eclipse/news にある画像の、ファイル名（news-1 など）から画像のパスを引ける表
  // 「news-記事の id.webp」という名前で置くだけで、カードに出る
  const images = Object.fromEntries(
    readdirSync(path.join(process.cwd(), "public/eclipse/news"))
      .filter((file) => file.endsWith(".webp"))
      .map((file) => [path.parse(file).name, `/eclipse/news/${file}`]),
  );

  return (
    // 地は白にごく薄く黒を混ぜた紙の色。before は上下の端にだけ見える斜めの縞
    <section
      className="relative isolate overflow-hidden bg-[color-mix(in_srgb,var(--color-black)_4%,var(--color-white))] bg-[radial-gradient(ellipse_at_90%_3%,color-mix(in_srgb,var(--color-white)_60%,transparent),transparent_50%),linear-gradient(113deg,transparent_2%,var(--streak)_2.2%,transparent_2.5%,transparent_48%,var(--streak)_48.2%,transparent_58%)] py-[6.15vw] leading-[normal] text-black [--streak:color-mix(in_srgb,var(--color-black)_5%,transparent)]
        before:absolute before:inset-0 before:-z-2 before:bg-[repeating-linear-gradient(107deg,transparent_0_5.9vw,var(--streak)_6.41vw_11.03vw,transparent_11.28vw_17.69vw)] before:opacity-45 before:[mask-image:linear-gradient(transparent_0,var(--color-black)_4%,transparent_21%,transparent_84%,var(--color-black)_100%)] desktop:pt-[6.25vw] desktop:pb-[5.21vw] desktop:before:bg-[repeating-linear-gradient(107deg,transparent_0_1.2vw,var(--streak)_1.3vw_2.24vw,transparent_2.29vw_3.59vw)]"
      id="news"
      aria-labelledby="news-heading"
    >
      {/* 背景の斜めストライプ */}
      <div
        className="absolute -top-[51.28vw] left-[54%] -z-1 h-[92.31vw] w-[123.08vw] -skew-x-[19deg] bg-[repeating-linear-gradient(90deg,var(--streak)_0_5.38vw,transparent_5.38vw_14.1vw)]
          desktop:-top-[10.42vw] desktop:h-[18.75vw] desktop:w-[25vw] desktop:bg-[repeating-linear-gradient(90deg,var(--streak)_0_1.09vw,transparent_1.09vw_2.86vw)]"
        aria-hidden="true"
      ></div>

      {/* 見出しとカード一覧。絞り込みの状態を共有するので、見出しも NewsCards の中で出す */}
      <NewsCards dict={{ news: dict.news }} images={images} />
    </section>
  );
}
