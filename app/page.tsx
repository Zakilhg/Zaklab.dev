import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";
import { projects } from "@/content/projects";

export default function Home() {
  // Section numbers stay sequential whether or not the Work section is shown.
  const order = ["services", ...(projects.length ? ["work"] : []), "experience", "skills", "about", "contact"];
  const n = (id: string) => String(order.indexOf(id) + 1).padStart(2, "0");

  return (
    <>
      <PersonJsonLd />
      <Hero />
      <Marquee />
      <Services index={n("services")} />
      <Work index={n("work")} />
      <Experience index={n("experience")} />
      <Skills index={n("skills")} />
      <About index={n("about")} />
      <Contact index={n("contact")} />
    </>
  );
}
