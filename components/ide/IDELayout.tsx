"use client";

import { useEffect, useState } from "react";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import HomeSection from "@/components/sections/HomeSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SideBar from "./SideBar";
import SearchPanel from "./SearchPanel";
import StatusBar from "./StatusBar";
import TabBar from "./TabBar";
import TabContent from "./TabContent";
import TopBar from "./TopBar";

export type TabId = "home" | "projects" | "about" | "contact";

const tabs = [
  { id: "home", label: "home.tsx" },
  { id: "projects", label: "projects.ts" },
  { id: "about", label: "about.md" },
  { id: "contact", label: "contact.json" },
] as const;

export default function IDELayout() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [searchOpen, setSearchOpen] = useState(false);

  const content = {
    home: <HomeSection onNavigate={setActiveTab} />,
    projects: <ProjectsSection />,
    about: <AboutSection />,
    contact: <ContactSection />,
  } as const;

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="relative min-h-screen bg-zinc-100 px-4 py-8 dark:bg-[#0b0d14]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(120,120,255,0.15),_transparent_45%),radial-gradient(circle_at_bottom,_rgba(40,200,160,0.12),_transparent_45%)]"
      />
      <div className="relative mx-auto flex min-h-[84vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-zinc-200/70 bg-white/80 shadow-[0_20px_60px_rgba(15,23,42,0.15)] backdrop-blur dark:border-white/10 dark:bg-zinc-950/80">
        <TopBar projectName="ZakLab" />
        <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
          <SideBar onSearch={() => setSearchOpen(true)} />
          <div className="flex min-h-0 flex-1 flex-col border-l border-zinc-200/60 dark:border-white/10">
            <TabBar
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
            <TabContent activeTab={activeTab} content={content} />
          </div>
        </div>
        <StatusBar activeTab={activeTab} />
      </div>
      <SearchPanel
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTab={setActiveTab}
      />
    </div>
  );
}
