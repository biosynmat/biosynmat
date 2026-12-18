"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { contact, specimenFor, specimens } from "@/lib/specimens";
import { cn } from "@/lib/utils";

function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("display text-[1.75rem] leading-none tracking-[-0.02em]", className)}>
      Bio<em>Syn</em>Mat
    </span>
  );
}

function SlideBox({ onClose, pathname }: { onClose: () => void; pathname: string }) {
  const current = specimenFor(pathname);
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <motion.div
      id="slide-box"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="graticule-dark fixed inset-0 z-[80] overflow-y-auto bg-void/[0.97] text-bone"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { delay: 0.25, duration: 0.3 } }}
    >
      <div className="mx-auto flex min-h-full max-w-6xl flex-col px-5 pb-10 pt-24 sm:px-8">
        <div className="hud flex flex-wrap items-end justify-between gap-4 text-white/55">
          <p>
            Slide box · {specimens.length} specimens
            <br />
            Choose a slide to put it under the objective
          </p>
          <p className="text-right">
            Currently viewing
            <br />
            <span className="text-gfp">
              {current.code} · {current.label}
            </span>
          </p>
        </div>

        <nav aria-label="Primary" className="mt-8 flex flex-col gap-2.5" onMouseLeave={() => setHovered(null)}>
          {specimens.map((s, index) => {
            const isCurrent = s.href === current.href;
            const dim = hovered !== null && hovered !== s.href;
            return (
              <motion.div
                key={s.href}
                initial={{ x: "110%", rotate: 3 }}
                animate={{ x: 0, rotate: 0 }}
                exit={{ x: "-110%", rotate: -2, transition: { duration: 0.35, delay: index * 0.02, ease: [0.7, 0, 0.84, 0] } }}
                transition={{ duration: 0.8, delay: 0.05 + index * 0.045, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  href={s.href}
                  onClick={onClose}
                  onMouseEnter={() => setHovered(s.href)}
                  onFocus={() => setHovered(s.href)}
                  aria-current={isCurrent ? "page" : undefined}
                  data-cursor="Load slide"
                  className={cn(
                    "glass-slide group relative flex h-[clamp(50px,7.2vh,80px)] items-stretch overflow-hidden rounded-[5px] transition-all duration-500",
                    dim ? "opacity-35" : "opacity-100",
                    hovered === s.href ? "translate-x-5" : "",
                  )}
                >
                  <span className="frosted-label flex w-[42%] shrink-0 items-center gap-4 px-4 text-void sm:w-[30%] sm:px-5">
                    <span className="hud text-void/55">{s.code}</span>
                    <span className="display truncate text-2xl sm:text-[2.1rem]">{s.label}</span>
                  </span>
                  <span className="relative flex flex-1 items-center justify-between gap-4 px-5">
                    <span
                      aria-hidden="true"
                      className="absolute left-[18%] top-1/2 h-[70%] w-[38%] -translate-y-1/2 rounded-[50%] opacity-60 blur-md transition duration-700 group-hover:scale-110 group-hover:opacity-100"
                      style={{ background: `radial-gradient(closest-side, ${s.hue[0]}, ${s.hue[1]}66 55%, transparent)` }}
                    />
                    <span aria-hidden="true" className="absolute left-[16%] top-[12%] h-[76%] w-[42%] border border-white/15" />
                    <span className="hud relative hidden text-white/70 md:block">{s.note}</span>
                    <span className="hud relative ml-auto flex items-center gap-2 text-white/70">
                      {isCurrent ? (
                        <>
                          <span className="blink h-1.5 w-1.5 rounded-full bg-rfp" /> Under objective
                        </>
                      ) : (
                        <>Stain: {s.stain}</>
                      )}
                    </span>
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </nav>

        <div className="hud mt-auto flex flex-wrap justify-between gap-4 pt-10 text-white/55">
          <a href={`mailto:${contact.email}`} className="text-bone hover:text-gfp">
            {contact.email}
          </a>
          <span>{contact.coords}</span>
        </div>
      </div>
    </motion.div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [prev, setPrev] = useState(pathname);
  const isAdmin = pathname.startsWith("/admin");
  const current = specimenFor(pathname);

  if (prev !== pathname) {
    setPrev(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (isAdmin) {
    return (
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-3 text-void">
            <Image src="/logo.svg" alt="" width={32} height={32} className="h-8 w-8" />
            <Wordmark className="text-2xl" />
          </Link>
          <Link href="/" className="text-sm font-medium text-slate-600 hover:text-void">
            View site →
          </Link>
        </div>
      </header>
    );
  }

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[85] text-white mix-blend-difference">
        <div className="flex items-start justify-between px-5 pt-5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="BioSynMat home" className="pointer-events-auto flex items-center gap-3" data-cursor="Home">
            <Wordmark />
            <span className="hud hidden leading-tight text-white/70 sm:block lg:hidden 2xl:block">
              Lab of
              <br />
              synthetic life
            </span>
          </Link>

          <nav aria-label="Main" className="pointer-events-auto hidden items-center gap-1 pt-1 lg:flex">
            {specimens
              .filter((item) => item.href !== "/")
              .map((item) => {
                const active = item.href === current.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "hud group relative rounded-full px-2.5 py-2 transition-colors xl:px-3",
                      active ? "text-white" : "text-white/70 hover:text-white",
                      item.href === "/opportunities" && "ml-3 border border-white/60 px-4 text-white xl:px-4",
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "absolute inset-x-3 bottom-1 h-px origin-left bg-white transition-transform duration-500",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                );
              })}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="slide-box"
            aria-label={open ? "Close the slide box" : "Open the slide box navigation"}
            data-cursor={open ? "Close" : "Open"}
            className="hud pointer-events-auto flex items-center gap-3 pt-1.5 text-white lg:hidden"
          >
            <span className="relative block h-4 w-7" aria-hidden="true">
              <span className={cn("absolute left-0 h-[3px] w-7 border border-white transition-all duration-500", open ? "top-[7px] rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 top-[7px] h-[3px] w-7 border border-white transition-all duration-300", open ? "opacity-0" : "")} />
              <span className={cn("absolute left-0 h-[3px] w-7 border border-white transition-all duration-500", open ? "top-[7px] -rotate-45" : "top-[14px]")} />
            </span>
            {open ? "Close" : `Slides (${String(specimens.length).padStart(2, "0")})`}
          </button>
        </div>
      </header>

      <AnimatePresence>{open ? <SlideBox onClose={() => setOpen(false)} pathname={pathname} /> : null}</AnimatePresence>
    </>
  );
}
