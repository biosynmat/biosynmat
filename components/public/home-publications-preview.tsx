"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { readPublications } from "@/lib/firebase/public-read";
import { LoadingIndicator } from "@/components/ui/loading-indicator";
import { EmptyState } from "@/components/ui/empty-state";
import { FollowLens } from "@/components/specimen/follow-lens";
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
    <ol className="border-t border-void/15" onMouseLeave={() => setHovered(null)}>
      <FollowLens src={hovered} label="Cover" />
      {items.slice(0, limitCount).map((item, index) => {
        const Row = item.url ? "a" : "div";
        return (
          <li key={item.id}>
            <Row
              {...(item.url ? { href: item.url, target: "_blank", rel: "noopener noreferrer", "data-cursor": "Read paper" } : {})}
              onMouseEnter={() => setHovered(item.coverImage || null)}
              className="group grid grid-cols-[3rem_1fr] items-baseline gap-x-4 gap-y-2 border-b border-void/15 py-7 transition-colors duration-500 hover:bg-void/[0.04] sm:grid-cols-[4.5rem_1fr_auto] sm:gap-x-8"
            >
              <span className="hud text-void/45">[{String(index + 1).padStart(2, "0")}]</span>
              <span>
                <span className="display block text-3xl leading-[1.02] text-void transition-transform duration-500 group-hover:translate-x-2 sm:text-[2.6rem]">
                  {item.title}
                </span>
                <span className="mt-3 block max-w-3xl text-sm leading-relaxed text-void/60">
                  {item.authors}
                  {item.venue ? (
                    <>
                      {" · "}
                      <em className="text-void/80">{item.venue}</em>
                    </>
                  ) : null}
                </span>
              </span>
              <span className="hud col-start-2 flex items-center gap-3 text-void/60 sm:col-start-3 sm:row-start-1">
                {item.year}
                {item.url ? <ArrowUpRight className="h-4 w-4 transition duration-500 group-hover:rotate-45 group-hover:text-void" /> : null}
              </span>
            </Row>
          </li>
        );
      })}
    </ol>
  );
}
