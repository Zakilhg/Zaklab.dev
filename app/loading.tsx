import { LogoLoader } from "@/components/ui/LogoLoader";

/** Shown by Next.js while a route's content is still arriving (e.g. a case study on a slow connection). */
export default function Loading() {
  return (
    <div className="wrap grid min-h-[60dvh] place-items-center py-24">
      <LogoLoader className="size-16" label="Loading page" />
    </div>
  );
}
