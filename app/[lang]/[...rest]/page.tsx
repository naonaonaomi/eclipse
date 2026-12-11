import { notFound } from "next/navigation";

// どのページにも当てはまらないURLを受けて、404ページを出す
export default function CatchAll() {
  notFound();
}
