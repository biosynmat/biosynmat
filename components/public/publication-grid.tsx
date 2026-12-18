"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { HoverImage } from "@/components/fx/hover-image";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { PublicationRecord } from "@/lib/admin-types";

type PublicationGridProps = {
  items: PublicationRecord[];
};

export function PublicationGrid({ items }: PublicationGridProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedPublication = useMemo(
    () => items.find((item) => item.id === selectedId) ?? null,
    [items, selectedId],
  );

  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <>
      <HoverImage src={hovered} alt="" />
      <div className="border-t border-ink/15" onMouseLeave={() => setHovered(null)}>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            data-cursor="Open"
            onClick={() => setSelectedId(item.id)}
            onMouseEnter={() => setHovered(item.coverImage || null)}
            className="group relative isolate grid w-full grid-cols-[auto_1fr] items-center gap-x-5 gap-y-1 overflow-hidden border-b border-ink/15 py-7 text-left sm:gap-x-10 lg:grid-cols-[6rem_1.4fr_1fr]"
          >
            <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-ink transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-x-100" />
            <span className="font-display text-2xl text-teal-700 transition-colors group-hover:text-glow">{item.year}</span>
            <span className="font-display text-2xl leading-tight text-ink transition-all duration-500 group-hover:translate-x-3 group-hover:text-white sm:text-3xl">
              {item.title}
            </span>
            <span className="col-span-2 col-start-1 line-clamp-2 text-sm text-slate-500 transition-colors group-hover:text-slate-300 lg:col-span-1 lg:col-start-3">
              {item.venue ? `${item.venue} · ` : ""}
              {item.authors}
            </span>
          </button>
        ))}
      </div>

      <Dialog
        open={Boolean(selectedPublication)}
        onOpenChange={(open) => !open && setSelectedId(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto p-4 sm:max-w-3xl sm:p-6">
          {selectedPublication ? (
            <>
              <DialogHeader>
                {selectedPublication.coverImage ? (
                  <div className="relative mx-auto aspect-[4/5] w-full max-w-[240px] rounded-xl border border-slate-200 bg-slate-100 p-2 sm:max-w-[320px]">
                    <Image
                      src={selectedPublication.coverImage}
                      alt={`${selectedPublication.title} cover`}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                ) : null}
                <DialogTitle>{selectedPublication.title}</DialogTitle>
                <DialogDescription>
                  {selectedPublication.authors}
                </DialogDescription>
              </DialogHeader>
              <div>
                {selectedPublication.abstract ? (
                  <p className="text-sm mt-5 text-slate-700">
                    {selectedPublication.abstract}
                  </p>
                ) : null}
              </div>
              <div className="mt-4 space-y-4">
                <p className="text-sm text-slate-600">
                  {selectedPublication.year && String(selectedPublication.year)}
                </p>
              </div>

              <DialogFooter className="bg-white">
                {selectedPublication.url ? (
                  <a
                    href={selectedPublication.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="teal-link inline-flex items-center rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold transition hover:bg-teal-800"
                  >
                    View Publication
                  </a>
                ) : null}
                <DialogClose className="inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                  Close
                </DialogClose>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
