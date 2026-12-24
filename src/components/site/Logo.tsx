import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 48 48" aria-hidden="true" className="size-5 text-primary">
        <path
          fill="currentColor"
          d="M24 0c2.2 13.6 10.4 21.8 24 24-13.6 2.2-21.8 10.4-24 24C21.8 34.4 13.6 26.2 0 24 13.6 21.8 21.8 13.6 24 0z"
        />
      </svg>
      <span className="font-display text-lg font-bold tracking-[0.14em]">NYOTAONE</span>
    </span>
  );
}
