"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { useState } from "react";
import { HoverImage } from "@/components/fx/hover-image";
import { queryKeys } from "@/lib/query-keys";
import { readNews } from "@/lib/firebase/public-read";
import { LoadingIndicator } from "@/components/ui/loading-indicator";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type NewsFeedProps = {
  limitCount?: number;
};

export function NewsFeed({ limitCount }: NewsFeedProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const { data: items = [], isLoading } = useQuery({
    queryKey: queryKeys.news(limitCount),
    queryFn: () => readNews(limitCount),
  });

  if (isLoading) {
    return <LoadingIndicator label="Loading news..." />;
  }

  if (items.length === 0) {
    return <EmptyState message="No news added yet." />;
  }

  return (
    <div className="border-t border-ink/15" onMouseLeave={() => setHovered(null)}>
      <HoverImage src={hovered} alt="" />
      {items.map((item, index) => {
        const newsImages =
          item.images.length > 0 ? item.images : item.image ? [item.image] : [];
        const coverImage = newsImages[0] ?? "";

        return (
          <Dialog key={item.id}>
            <DialogTrigger asChild>
              <button
                type="button"
                data-cursor="Read"
                onMouseEnter={() => setHovered(coverImage || null)}
                onFocus={() => setHovered(coverImage || null)}
                className="group relative isolate grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 overflow-hidden border-b border-ink/15 py-7 text-left sm:gap-x-10 sm:py-9 lg:grid-cols-[8rem_1fr_1fr_auto]"
              >
                <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-teal-300 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700 transition-colors group-hover:text-ink">
                  <span className="hidden lg:inline">{item.date || `0${index + 1}`}</span>
                  <span className="lg:hidden">0{index + 1}</span>
                </span>
                <span className="font-display text-3xl leading-[1.05] text-ink transition-transform duration-500 group-hover:translate-x-3 sm:text-4xl lg:text-5xl">
                  {item.title}
                </span>
                <span className="col-span-3 col-start-1 line-clamp-2 text-sm leading-relaxed text-slate-600 group-hover:text-ink lg:col-span-1 lg:col-start-3">
                  {item.date ? (
                    <span className="mr-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 lg:hidden">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {item.date}
                    </span>
                  ) : null}
                  {item.summary}
                </span>
                <span className="col-start-3 row-start-1 inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 text-ink transition duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-white lg:col-start-4">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </button>
            </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto p-4 sm:max-w-5xl sm:p-6">
                {newsImages.length > 0 ? (
                  <div
                    className={`mb-4 grid gap-2 ${
                      newsImages.length === 1 ? "grid-cols-1 place-items-center" : "sm:grid-cols-2"
                    }`}
                  >
                    {newsImages.map((url, index) => (
                      <div
                        key={`${url}-${index}`}
                        className={`${newsImages.length === 1 ? "w-full max-w-2xl" : "w-full"}`}
                      >
                        <Image
                          src={url}
                          alt={`${item.title} image ${index + 1}`}
                          width={1200}
                          height={675}
                          className="aspect-[16/9] w-full rounded-xl border border-slate-200 bg-slate-50 object-contain"
                        />
                      </div>
                    ))}
                  </div>
                ) : null}
                <DialogHeader className="pr-8">
                  {item.date ? (
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {item.date}
                    </p>
                  ) : null}
                  <DialogTitle>{item.title}</DialogTitle>
                  {item.summary ? (
                    <DialogDescription>{item.summary}</DialogDescription>
                  ) : null}
                </DialogHeader>
                {item.contentHtml ? (
                  <div
                    className="prose-news mt-4 max-w-none text-sm text-slate-700"
                    dangerouslySetInnerHTML={{ __html: item.contentHtml }}
                  />
                ) : null}
              </DialogContent>
          </Dialog>
        );
      })}
    </div>
  );
}
