import { notFound } from "next/navigation";

// どのページにも当てはまらないURLを受けて、ゲーム側の404ページを出す
export default function CatchAll() {
  notFound();
}
