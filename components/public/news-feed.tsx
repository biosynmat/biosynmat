"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { useState } from "react";
import { FollowLens } from "@/components/specimen/follow-lens";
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
    <div className="border-t border-white/15" onMouseLeave={() => setHovered(null)}>
      <FollowLens src={hovered} label="Entry" />
      {items.map((item, index) => {
        const newsImages =
          item.images.length > 0 ? item.images : item.image ? [item.image] : [];
        const coverImage = newsImages[0] ?? "";

        return (
          <Dialog key={item.id}>
            <DialogTrigger asChild>
              <button
                type="button"
                data-cursor="Read entry"
                onMouseEnter={() => setHovered(coverImage || null)}
                onFocus={() => setHovered(coverImage || null)}
                className="group grid w-full gap-x-10 gap-y-3 border-b border-white/15 py-9 text-left transition-colors duration-500 hover:bg-white/[0.03] lg:grid-cols-[11rem_1.3fr_1fr]"
              >
                <span className="hud flex items-center gap-2 text-gfp">
                  <span className="h-1.5 w-1.5 rounded-full bg-gfp" />
                  Entry {String(index + 1).padStart(2, "0")}
                  {item.date ? <span className="text-white/45">· {item.date}</span> : null}
                </span>
                <span className="display text-4xl leading-[1] text-bone transition-transform duration-500 group-hover:translate-x-2 sm:text-5xl">
                  {item.title}
                </span>
                <span className="flex items-start justify-between gap-6">
                  <span className="line-clamp-3 text-sm leading-relaxed text-white/60">{item.summary}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-white/50 transition duration-500 group-hover:rotate-45 group-hover:text-gfp" />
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
