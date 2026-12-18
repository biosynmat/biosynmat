"use client";

import { cn } from "@/lib/utils";

type LoadingIndicatorProps = {
  label?: string;
  className?: string;
};

/** A reticle hunting for focus while data loads. */
export function LoadingIndicator({ label = "Loading data...", className }: LoadingIndicatorProps) {
  return (
    <div className={cn("flex items-center gap-4 py-10 opacity-70", className)} role="status" aria-live="polite">
      <span className="relative block h-10 w-10">
        <span className="absolute inset-0 animate-spin rounded-full border border-current border-t-transparent [animation-duration:1.6s]" />
        <span className="absolute inset-[30%] animate-pulse rounded-full bg-current opacity-40 blur-[3px]" />
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current opacity-30" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current opacity-30" />
      </span>
      <span className="font-mono text-xs uppercase tracking-[0.12em]">Focusing · {label}</span>
    </div>
  );
}
