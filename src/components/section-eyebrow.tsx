import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionEyebrowProps = {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
};

export function SectionEyebrow({ children, tone = "dark", className }: SectionEyebrowProps) {
  const isLight = tone === "light";

  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em]",
        isLight ? "text-clay-soft" : "text-clay",
        className,
      )}
    >
      <span
        className={cn("h-px w-8 shrink-0", isLight ? "bg-clay-soft/70" : "bg-clay/70")}
        aria-hidden="true"
      />
      {children}
    </p>
  );
}
