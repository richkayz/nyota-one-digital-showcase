import logo from "@/assets/nyotaone-logo.png.asset.json";
import { cn } from "@/lib/utils";

/**
 * The official NyotaOne emblem, shown as supplied (never recoloured, cropped or stretched),
 * with the brand name set in type beside it.
 */
export function Logo({ className, large }: { className?: string; large?: boolean }) {
  return (
    <span className={cn("inline-flex items-center", large ? "gap-4" : "gap-2.5", className)}>
      <img
        src={logo.url}
        alt=""
        width={200}
        height={200}
        decoding="async"
        className={cn("shrink-0 object-contain", large ? "size-20 sm:size-24" : "size-11 lg:size-13")}
      />
      <span
        className={cn(
          "font-bold tracking-tight",
          large ? "text-3xl sm:text-4xl" : "text-[1.15rem] lg:text-xl",
        )}
      >
        Nyota<span className="text-brand">One</span>
      </span>
    </span>
  );
}
