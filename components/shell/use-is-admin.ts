"use client";

import { usePathname } from "next/navigation";

export function useIsAdmin() {
  return (usePathname() ?? "").startsWith("/admin");
}
