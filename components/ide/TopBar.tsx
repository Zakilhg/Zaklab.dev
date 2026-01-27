import ThemeToggle from "@/components/ui/ThemeToggle";

type TopBarProps = {
  projectName: string;
};

export default function TopBar({ projectName }: TopBarProps) {
  return (
    <div className="flex items-center justify-between border-b border-zinc-200/60 bg-white/80 px-4 py-3 dark:border-white/10 dark:bg-zinc-950/80">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
        </div>
        <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
          {projectName}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
      </div>
    </div>
  );
}
