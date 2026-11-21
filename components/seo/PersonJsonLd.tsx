import { experience } from "@/content/experience";
import { spokenLanguages } from "@/content/skills";
import { site } from "@/content/site";

/** schema.org Person — helps search engines tie the site, GitHub and LinkedIn to one identity. */
export function PersonJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.role,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Lorton", addressRegion: "VA", addressCountry: "US" },
    knowsLanguage: spokenLanguages,
    knowsAbout: ["Laravel", "PHP", "React", "Node.js", "Express", "MongoDB", "JavaScript", "Web development"],
    alumniOf: { "@type": "EducationalOrganization", name: "OFPPT" },
    worksFor: { "@type": "Organization", name: experience[0].org },
    sameAs: [site.links.github, site.links.linkedin, site.links.upwork].filter(Boolean),
  };
  return (
    <script
      type="application/ld+json"
      // Static, build-time data only — no user input reaches this.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
