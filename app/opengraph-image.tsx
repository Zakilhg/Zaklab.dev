import { renderOg, ogSize } from "@/components/seo/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ eyebrow: site.availability, title: site.name, subtitle: site.role });
}
