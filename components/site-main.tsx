"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Public pages run full-bleed; admin pages keep a padded, centred column below the fixed header. */
export function SiteMain({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return (
      <main className="flex flex-1 justify-center bg-white pt-24">
        <div className="w-full max-w-7xl">{children}</div>
      </main>
    );
  }

  return <main className="flex-1">{children}</main>;
}
