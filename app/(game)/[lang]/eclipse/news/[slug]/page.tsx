import { notFound } from "next/navigation";

export function generateStaticParams(): { lang: string; slug: string }[] {
  return [];
}

// No detail content is available yet. Keep the route for future implementation.
export default async function NewsPostPage(
  props: PageProps<"/[lang]/eclipse/news/[slug]">,
) {
  await props.params;
  notFound();
}
