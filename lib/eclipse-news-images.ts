// ニュース記事の画像を public のフォルダーから探す。ファイルを読むので、サーバーでだけ動く
// 画像は「news-記事の id.webp」という名前で置く（例: news-1.webp）。置くだけでカードに出る

import { readdirSync } from "node:fs";
import path from "node:path";

// 画像の置き場所。public から見たパス
const directory = "/eclipse/news";

// 画像のある記事について、ファイル名（news-1 など）から画像のパスを引ける表を作る
export function findNewsImages() {
  const files = readdirSync(path.join(process.cwd(), "public", directory));

  return Object.fromEntries(
    files
      .filter((file) => file.endsWith(".webp"))
      .map((file) => [path.parse(file).name, `${directory}/${file}`]),
  );
}
