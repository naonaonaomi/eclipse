// ゲームシステムを1つ紹介するカード。左に分類・タイトル・説明、右に画像を置く

import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import type { SystemCard as SystemCardItem, SystemCardText } from "@/lib/constants/eclipse-system";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import SystemCardImages from "./SystemCardImages";
import styles from "./SystemCard.module.css";

// カードの画像を public/eclipse/system の「順番_slug」というフォルダーから探す（例: 1_network-assault）
// 画像を置くだけでカードに出る。画像のパスをファイル名の順（1, 2, 10 の順）に並べて返し、無ければ空
function findImages(order: number, slug: string) {
  const folder = `/eclipse/system/${order}_${slug}`;
  const absolute = path.join(process.cwd(), "public", folder);
  if (!existsSync(absolute)) return [];

  return readdirSync(absolute)
    .filter((name) => /\.(avif|webp|jpe?g|png)$/i.test(name))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((name) => `${folder}/${name}`);
}

export default function SystemCard({ item, text, order, labels }: {
  item: SystemCardItem;                                              // 言語に依存しない項目
  text: SystemCardText;                                              // 表示言語の文章
  order: number;                                                     // 何番目のカードか（1始まり）。画像のフォルダー名に使う
  labels: Pick<Dictionary["system"], "imagesLabel" | "imageLabel">; // ドットの読み上げ用の文言
}) {
  return (
    <article className={styles["system-card"]}>
      {/* PCの白い地。切り欠きのある白い面 */}
      <svg
        className={styles["frame"]}
        viewBox="0 0 1774 887"
        aria-hidden="true"
      >
        {/* 白い地。切り欠きのあるカードの形。左上に飛び出すタブは、幅が文字数で変わるので分類の側で描く */}
        <path d="M75 168H1684L1705 189V612L1527 789H1152L1134 771V735H887L834 789H95L75 770Z" fill="var(--color-white)" />
      </svg>

      <div className={styles["face"]}>
        {/* 分類 */}
        <p className={styles["eyebrow"]}>{text.eyebrow}</p>

        {/* 画像と、画像を切り替えるドット */}
        <SystemCardImages
          images={findImages(order, item.slug)}
          alt={text.imageAlt ?? ""}
          labels={labels}
        />

        {/* 英字タイトル。2行に分けて大きく出す */}
        <h3 className={styles["title"]}>
          <span>{item.title[0]}</span>
          <span>{item.title[1]}</span>
        </h3>

        {/* キャッチコピーと説明文 */}
        <div className={styles["body"]}>
          <p className={styles["headline"]}>{text.headline}</p>
          <span className={styles["rule"]} aria-hidden="true"></span>
          <p className={styles["description"]}>{text.description}</p>
        </div>
      </div>

      {/* PCの紫の縁。画像や文字に隠れないよう、いちばん上に重ねる */}
      <svg
        className={styles["edges"]}
        viewBox="0 0 1774 887"
        aria-hidden="true"
      >
        {/* カードの左辺・下辺・右下の斜めに沿う幅5.5の帯。前半が外側の辺、後半が内側の辺 */}
        <path
          fill="var(--color-purple)"
          d="M75 129V770L95 789H834L887 735H1134V771L1152 789H1527L1705 612H1697.2L1524.7 783.5H1154.3L1139.5 768.7V729.5H884.7L831.7 783.5H97.2L80.5 767.6V134.5Z"
        />
      </svg>
    </article>
  );
}
