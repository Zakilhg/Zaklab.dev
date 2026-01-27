import type { TabId } from "./IDELayout";

type Tab = {
  id: TabId;
  label: string;
};

type TabBarProps = {
  tabs: readonly Tab[];
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
};

export default function TabBar({ tabs, activeTab, onTabChange }: TabBarProps) {
  return (
    <div
      role="tablist"
      aria-label="File tabs"
      className="flex flex-wrap border-b border-zinc-200/60 bg-zinc-50/70 px-2 py-2 dark:border-white/10 dark:bg-zinc-900/40"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`mx-1 flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition cursor-pointer ${
              isActive
                ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
