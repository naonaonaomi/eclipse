import { notFound } from "next/navigation";

export function generateStaticParams(): { lang: string; slug: string }[] {
  return [];
}

// No detail content is available yet. Keep the route for future implementation.
export default async function DlcLandingPage(
  props: PageProps<"/[lang]/eclipse/dlc/[slug]">,
) {
  await props.params;
  notFound();
}
