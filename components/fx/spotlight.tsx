"use client";

import type { HTMLAttributes, PointerEvent } from "react";
import { cn } from "@/lib/utils";

/** A card whose background lights up under the cursor. */
export function Spotlight({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div {...rest} onPointerMove={onMove} className={cn("spotlight-card", className)}>
      {children}
    </div>
  );
}
