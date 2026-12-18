"use client";

import Image from "next/image";
import { CalendarDays, Images, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { GalleryRecord } from "@/lib/admin-types";
import { EmptyState } from "@/components/ui/empty-state";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

type GalleryFeedProps = {
  items: GalleryRecord[];
};

const spanClasses = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-2",
  "md:col-span-2 md:row-span-1",
];

export function GalleryFeed({ items }: GalleryFeedProps) {
  const [selected, setSelected] = useState<GalleryRecord | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const indexedItems = useMemo(
    () =>
      items.map((item, index) => ({
        ...item,
        spanClass:
          spanClasses[index % spanClasses.length] ??
          "md:col-span-1 md:row-span-1",
      })),
    [items],
  );

  const openModal = (item: GalleryRecord) => {
    setSelected(item);
    setActiveImageIndex(0);
  };

  const closeModal = () => {
    setSelected(null);
  };

  if (items.length === 0) {
    return <EmptyState message="No gallery images added yet." />;
  }

  return (
    <>
      <div className="grid auto-rows-[160px] gap-3 md:grid-cols-4 md:auto-rows-[190px]">
        {indexedItems.map((item, index) => (
          <button
            key={item.id}
            type="button"
            data-cursor="Inspect"
            onClick={() => openModal(item)}
            className={`group relative overflow-hidden rounded-md bg-void text-left ${item.spanClass}`}
          >
            {item.images.length > 0 ? (
              <Image
                src={item.images[0] ?? ""}
                alt={item.title}
                width={1000}
                height={700}
                className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105"
              />
            ) : (
              <div className="h-full w-full bg-void-3" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-void/10 to-transparent" />
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition duration-500 group-hover:opacity-100">
              <path d="M4 14V4h10M86 4h10v10M96 86v10H86M14 96H4V86" fill="none" stroke="#7cffb2" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="hud absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-void/60 px-2.5 py-1 text-bone backdrop-blur">
              <Images className="h-3 w-3" />
              {String(index + 1).padStart(2, "0")} · {item.images.length}
            </span>
            <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
              <span className="min-w-0">
                <span className="display block truncate text-2xl text-bone">{item.title}</span>
                <span className="hud block truncate text-white/70">{item.date}</span>
              </span>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gfp text-void opacity-0 transition duration-500 group-hover:opacity-100">
                <Search className="h-4 w-4" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) closeModal();
        }}
      >
        {selected ? (
          <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto rounded-2xl border-slate-200 p-3 shadow-2xl sm:max-w-5xl sm:p-5">
            <DialogTitle className="sr-only">{selected.title}</DialogTitle>
            <DialogDescription className="sr-only">
              Gallery entry with {selected.images.length}{" "}
              {selected.images.length === 1 ? "image" : "images"}.
            </DialogDescription>
            <div className="max-h-[58vh] overflow-auto rounded-xl bg-slate-100 p-2 sm:max-h-[68vh]">
              {selected.images.length > 0 ? (
                <Image
                  src={
                    selected.images[activeImageIndex] ??
                    selected.images[0] ??
                    ""
                  }
                  alt={selected.title}
                  width={1600}
                  height={1000}
                  className="h-auto w-full rounded-lg border border-slate-200 object-contain"
                />
              ) : (
                <div className="rounded-lg border border-slate-200 bg-slate-200 p-12 text-center text-sm text-slate-600">
                  No image available for this entry.
                </div>
              )}
            </div>

            {selected.images.length > 1 ? (
              <div className="mt-3 grid max-h-36 grid-cols-4 gap-2 overflow-y-auto sm:grid-cols-6">
                {selected.images.map((url, index) => (
                  <button
                    key={`${url}-${index}`}
                    type="button"
                    onClick={() => setActiveImageIndex(index)}
                    className={`overflow-hidden rounded-md border ${activeImageIndex === index ? "border-teal-600" : "border-slate-200"}`}
                  >
                    <Image
                      src={url}
                      alt={`${selected.title} preview ${index + 1}`}
                      width={240}
                      height={160}
                      className="h-16 w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : null}

            <div className="mt-4 gap-1">
              <p className="text-lg font-semibold text-slate-900">
                {selected.title}
              </p>
              <div className="gap-2 flex flex-row">
                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-600">
                  <CalendarDays className="h-4 w-4" />
                  {selected.date}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                  <Images className="h-3.5 w-3.5" />
                  {selected.images.length}{" "}
                  {selected.images.length === 1 ? "image" : "images"}
                </p>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </>
  );
}
