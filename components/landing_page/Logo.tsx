import { cn } from "@/lib/utils";

/** Aethon Lab wordmark: a coral dot, then the name in the headline font. */
export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "inline-block h-5 w-5 flex-none rounded-full border-[1.5px] bg-coral",
          onDark ? "border-paper" : "border-ink",
        )}
      />
      <span
        className={cn(
          "whitespace-nowrap font-display text-[20px] font-bold tracking-tight",
          onDark ? "text-paper" : "text-ink",
        )}
      >
        Aethon Lab
      </span>
    </span>
  );
}
