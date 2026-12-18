"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { FollowLens } from "@/components/specimen/follow-lens";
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
  tone?: "bright" | "dark";
};

export function PublicationGrid({ items, tone = "bright" }: PublicationGridProps) {
  const dark = tone === "dark";
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedPublication = useMemo(
    () => items.find((item) => item.id === selectedId) ?? null,
    [items, selectedId],
  );

  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <>
      <FollowLens src={hovered} label="Cover" />
      <ol className={dark ? "border-t border-white/15" : "border-t border-void/15"} onMouseLeave={() => setHovered(null)}>
        {items.map((item, index) => (
          <li key={item.id}>
            <button
              type="button"
              data-cursor="Open"
              onClick={() => setSelectedId(item.id)}
              onMouseEnter={() => setHovered(item.coverImage || null)}
              className={`group grid w-full grid-cols-[3rem_1fr] items-baseline gap-x-4 gap-y-2 border-b py-7 text-left transition-colors duration-500 sm:grid-cols-[4.5rem_1fr_auto] sm:gap-x-8 ${dark ? "border-white/15 hover:bg-white/[0.03]" : "border-void/15 hover:bg-void/[0.04]"}`}
            >
              <span className={`hud ${dark ? "text-gfp" : "text-void/45"}`}>[{String(index + 1).padStart(2, "0")}]</span>
              <span>
                <span className={`display block text-3xl leading-[1.02] transition-transform duration-500 group-hover:translate-x-2 sm:text-[2.6rem] ${dark ? "text-bone" : "text-void"}`}>
                  {item.title}
                </span>
                <span className={`mt-3 block max-w-3xl text-sm leading-relaxed ${dark ? "text-white/60" : "text-void/60"}`}>
                  {item.authors}
                  {item.venue ? (
                    <>
                      {" · "}
                      <em className={dark ? "text-white/80" : "text-void/80"}>{item.venue}</em>
                    </>
                  ) : null}
                </span>
              </span>
              <span className={`hud col-start-2 sm:col-start-3 sm:row-start-1 ${dark ? "text-white/60" : "text-void/60"}`}>{item.year}</span>
            </button>
          </li>
        ))}
      </ol>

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
                    className="inline-flex items-center rounded-full bg-void px-4 py-2 text-sm font-semibold text-bone transition hover:bg-void/80"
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
