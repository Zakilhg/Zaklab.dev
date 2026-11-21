import { renderOg, ogSize } from "@/components/seo/og";
import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

export const alt = "Case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return renderOg({
    eyebrow: `Case study · ${site.name}`,
    title: project?.title ?? site.name,
    subtitle: project?.summary ?? site.role,
  });
}
