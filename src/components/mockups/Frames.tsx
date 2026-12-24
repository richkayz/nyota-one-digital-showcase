import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** A browser window drawn around its content. */
export function BrowserFrame({
  url,
  children,
  className,
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-foreground/15 bg-card shadow-mockup",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="flex items-center gap-3 border-b border-foreground/10 bg-surface px-3 py-2"
      >
        <span className="flex gap-1.5">
          <span className="size-2 rounded-full bg-foreground/25" />
          <span className="size-2 rounded-full bg-foreground/25" />
          <span className="size-2 rounded-full bg-foreground/25" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-background/70 px-3 py-0.5 text-center font-mono text-[10px] text-muted-foreground">
          {url}
        </span>
        <span className="w-9" />
      </div>
      {children}
    </div>
  );
}

/** A phone drawn around its content. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.6rem] border-[5px] border-foreground bg-foreground shadow-mockup",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute top-1.5 left-1/2 z-10 h-1.5 w-1/4 -translate-x-1/2 rounded-full bg-foreground"
      />
      <div className="overflow-hidden rounded-[1.25rem]">{children}</div>
    </div>
  );
}
