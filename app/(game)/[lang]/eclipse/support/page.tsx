// サポート情報を掲載する専用画面

import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";

export default async function SupportPage(
  props: PageProps<"/[lang]/eclipse/support">,
) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  return null;
}
