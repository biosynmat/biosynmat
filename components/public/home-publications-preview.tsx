"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { readPublications } from "@/lib/firebase/public-read";
import { LoadingIndicator } from "@/components/ui/loading-indicator";
import { EmptyState } from "@/components/ui/empty-state";
import { HoverImage } from "@/components/fx/hover-image";
import { queryKeys } from "@/lib/query-keys";

type HomePublicationsPreviewProps = {
  limitCount?: number;
};

/** Publications as an editorial index: year, title, venue; hover lights the row and floats the cover. */
export function HomePublicationsPreview({ limitCount = 6 }: HomePublicationsPreviewProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const { data: items = [], isLoading } = useQuery({
    queryKey: queryKeys.publications,
    queryFn: readPublications,
  });

  if (isLoading) {
    return <LoadingIndicator label="Loading publications..." />;
  }

  if (items.length === 0) {
    return <EmptyState message="Stay tuned..." />;
  }

  return (
    <div className="border-t border-ink/15" onMouseLeave={() => setHovered(null)}>
      <HoverImage src={hovered} alt="" />
      {items.slice(0, limitCount).map((item) => {
        const Row = item.url ? "a" : "div";
        return (
          <Row
            key={item.id}
            {...(item.url ? { href: item.url, target: "_blank", rel: "noopener noreferrer", "data-cursor": "Read" } : {})}
            onMouseEnter={() => setHovered(item.coverImage || null)}
            className="group relative isolate grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 overflow-hidden border-b border-ink/15 py-7 sm:gap-x-10 lg:grid-cols-[6rem_1.4fr_1fr_auto]"
          >
            <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-ink transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100" />
            <span className="font-display text-2xl text-teal-700 transition-colors group-hover:text-glow">{item.year}</span>
            <span className="font-display text-2xl leading-tight text-ink transition-all duration-500 group-hover:translate-x-3 group-hover:text-white sm:text-3xl">
              {item.title}
            </span>
            <span className="col-span-3 col-start-1 line-clamp-2 text-sm text-slate-500 transition-colors group-hover:text-slate-300 lg:col-span-1 lg:col-start-3">
              {item.venue ? `${item.venue} · ` : ""}
              {item.authors}
            </span>
            {item.url ? (
              <span className="col-start-3 row-start-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition duration-500 group-hover:rotate-45 group-hover:border-teal-300 group-hover:bg-teal-300 lg:col-start-4">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            ) : null}
          </Row>
        );
      })}
    </div>
  );
}
