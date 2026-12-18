"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { readPublications } from "@/lib/firebase/public-read";
import { LoadingIndicator } from "@/components/ui/loading-indicator";
import { EmptyState } from "@/components/ui/empty-state";
import { queryKeys } from "@/lib/query-keys";

type HomePublicationsPreviewProps = {
  limitCount?: number;
};

export function HomePublicationsPreview({ limitCount = 3 }: HomePublicationsPreviewProps) {
  const { data: items = [], isLoading } = useQuery({
    queryKey: queryKeys.publications,
    queryFn: readPublications,
  });

  const visibleItems = useMemo(() => {
    if (items.length === 0) {
      return [];
    }

    return items;
  }, [items]);

  const marqueeItems = useMemo(() => [...visibleItems, ...visibleItems], [visibleItems]);

  const durationSeconds = Math.max(visibleItems.length * 4, limitCount * 4, 14);

  if (isLoading) {
    return <LoadingIndicator label="Loading publications..." />;
  }

  if (visibleItems.length === 0) {
    return <EmptyState message="Stay tuned..." />;
  }

  return (
    <div className="overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div
        className="marquee-track flex w-max gap-4"
        style={{ ["--marquee-duration" as string]: `${durationSeconds}s` }}
      >
        {marqueeItems.map((item, index) => (
          <article
            key={`${item.id}-${index}`}
            className="flex w-[290px] shrink-0 flex-col rounded-[1.75rem] border border-slate-200 bg-paper p-6 transition duration-300 hover:-translate-y-1 hover:border-teal-400 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(15,118,110,0.45)] sm:w-[340px] lg:w-[380px]"
          >
            <div className={`mb-3 h-2 rounded-full bg-gradient-to-r ${item.coverTone}`} aria-hidden />
            <h3 className="font-display text-2xl leading-tight text-ink">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-700">{item.authors}</p>
            <p className="mb-5 mt-1 text-sm text-slate-500">{item.venue ? `${item.venue} - ${item.year}` : String(item.year)}</p>
            {item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex w-fit items-center rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
              >
                Read Publication
              </a>
            ) : null}
          </article>
        ))}
      </div>
      <style jsx>{`
        .marquee-track {
          animation: marquee-left var(--marquee-duration) linear infinite;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes marquee-left {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
