import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";

// Reserved for future content.
export default async function CharactersPage(props: PageProps<"/[lang]/eclipse/characters">) {
  const { lang } = await props.params;

  if (!isLocale(lang)) notFound();

  return null;
}
