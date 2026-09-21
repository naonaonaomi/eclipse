import { notFound } from "next/navigation";

export function generateStaticParams(): { lang: string; id: string }[] {
  return [];
}

// No detail content is available yet. Keep the route for future implementation.
export default async function CharacterPage(
  props: PageProps<"/[lang]/eclipse/characters/[id]">,
) {
  await props.params;
  notFound();
}
