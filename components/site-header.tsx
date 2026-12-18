"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";
import { navLinks, piDetails } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { ThemeArt } from "@/components/research/theme-art";
import { GooDroplets } from "@/components/home/goo-droplets";

const allLinks = [...navLinks, { href: "/research/funding", label: "Funding" }];

const blurbs: Record<string, string> = {
  "/": "Where matter behaves like life.",
  "/meet-ananya-mishra": "The principal investigator and her journey.",
  "/team": "The people building protocells.",
  "/research": "Four questions about synthetic life.",
  "/publications": "Our work, in print.",
  "/news": "What's new in the lab.",
  "/gallery": "Life in the lab, in pictures.",
  "/opportunities": "PhD, postdoc and internship positions.",
  "/research/funding": "The grants that fuel the science.",
};

function Preview({ href }: { href: string }) {
  if (href === "/") return <GooDroplets className="h-full w-full" />;
  if (href === "/meet-ananya-mishra")
    return <Image src={piDetails.image} alt="" fill sizes="40vw" className="object-cover object-top" />;
  if (href === "/team" || href === "/gallery")
    return <Image src="/team/group.jpeg" alt="" fill sizes="40vw" className="object-cover" />;
  const scheme: Record<string, string> = {
    "/research": "scheme-1",
    "/publications": "scheme-0",
    "/news": "scheme-2",
    "/opportunities": "scheme-3",
    "/research/funding": "scheme-2",
  };
  return <ThemeArt schemeId={scheme[href] ?? "scheme-0"} className="h-full w-full" />;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [hovered, setHovered] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const dash = useTransform(progress, [0, 1], [175.9, 0]);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/meet-ananya-mishra") return pathname === "/meet-ananya-mishra" || pathname === "/meet-pi";
    if (href === "/research") return pathname === "/research";
    return pathname === href || pathname.startsWith(`${href}/`);
  };
  const current = allLinks.find((link) => isActive(link.href));
  const previewHref = hovered ?? current?.href ?? "/";

  useEffect(() => {
    if (!open) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  return (
    <>
      {/* Corner: wordmark */}
      <Link
        href="/"
        aria-label="BioSynMat home"
        className="group fixed left-4 top-4 z-50 inline-flex items-center gap-3 sm:left-6 sm:top-6"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_-10px_rgba(6,18,26,0.5)] ring-1 ring-black/5 transition duration-500 group-hover:rotate-[25deg] sm:h-14 sm:w-14">
          <Image src="/logo.svg" alt="" width={44} height={44} className="h-9 w-9 object-contain sm:h-10 sm:w-10" />
        </span>
      </Link>
      <Link
        href="/"
        tabIndex={-1}
        aria-hidden="true"
        className="fixed left-[5.25rem] top-[2.15rem] z-50 hidden text-sm font-semibold tracking-[0.3em] text-white mix-blend-difference sm:block"
      >
        BIOSYNMAT
      </Link>

      {/* Corner: menu button with scroll-progress membrane */}
      <div className="fixed right-4 top-4 z-[75] flex items-center gap-4 sm:right-6 sm:top-6">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          data-cursor={open ? "Close" : "Menu"}
          className={cn(
            "group relative inline-flex h-14 w-14 items-center justify-center rounded-full shadow-[0_10px_30px_-10px_rgba(6,18,26,0.6)] transition-colors duration-500 sm:h-16 sm:w-16",
            open ? "bg-teal-300 text-ink" : "bg-ink text-white",
          )}
        >
          <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2" />
            <motion.circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="#5eead4"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="175.9"
              style={{ strokeDashoffset: dash }}
            />
          </svg>
          <span className="relative block h-3 w-5">
            <span
              className={cn(
                "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-500",
                open ? "top-1.5 rotate-45" : "top-0 group-hover:w-3",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-500",
                open ? "top-1.5 -rotate-45" : "top-3",
              )}
            />
          </span>
        </button>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none fixed right-[6.25rem] top-[2.6rem] z-[75] hidden text-xs font-semibold uppercase tracking-[0.3em] text-white mix-blend-difference sm:block"
      >
        {open ? "Close" : "Menu"}
      </span>

      {/* Left rail: where you are */}
      <div className="pointer-events-none fixed bottom-8 left-6 z-40 hidden origin-bottom-left -rotate-90 translate-x-4 items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-white mix-blend-difference lg:flex">
        <span className="h-px w-10 bg-current" />
        {current?.label ?? "BioSynMat"}
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="grain fixed inset-0 z-[70] overflow-y-auto bg-ink text-white"
            initial={{ clipPath: "circle(0% at calc(100% - 56px) 56px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 56px) 56px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 56px) 56px)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="grid-lines absolute inset-0 opacity-40" />
            <div className="relative grid min-h-full lg:grid-cols-[1.1fr_0.9fr]">
              <nav aria-label="Primary" className="flex flex-col justify-center px-6 pb-28 pt-28 sm:px-12 lg:pl-24">
                <ul onMouseLeave={() => setHovered(null)}>
                  {allLinks.map((item, index) => {
                    const active = isActive(item.href);
                    const dim = hovered !== null && hovered !== item.href;
                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 + index * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link
                          href={item.href}
                          onMouseEnter={() => setHovered(item.href)}
                          onFocus={() => setHovered(item.href)}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "group flex items-baseline gap-5 py-1 transition-all duration-500",
                            dim ? "opacity-30" : "opacity-100",
                          )}
                        >
                          <span className="w-8 shrink-0 font-sans text-xs tabular-nums text-white/40">
                            0{index + 1}
                          </span>
                          <span
                            className={cn(
                              "font-display text-[2.6rem] leading-[1.05] transition-transform duration-500 group-hover:translate-x-4 sm:text-6xl lg:text-[4.6vw]",
                              active ? "text-gradient italic" : "",
                            )}
                          >
                            {item.label}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="relative hidden flex-col justify-between border-l border-white/10 p-12 pt-28 lg:flex">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-ink-2">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={previewHref}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.08, filter: "blur(10px)" }}
                      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, scale: 0.96, filter: "blur(10px)" }}
                      transition={{ duration: 0.45 }}
                    >
                      <Preview href={previewHref} />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <p className="font-display mt-6 text-3xl italic text-white/80">{blurbs[previewHref]}</p>
                <div className="mt-10 grid grid-cols-2 gap-6 text-sm text-slate-400">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-white/40">Write to us</p>
                    <a href="mailto:ananyam@srmist.edu.in" className="mt-2 flex items-center gap-2 text-white hover:text-glow">
                      <Mail className="h-4 w-4" /> ananyam@srmist.edu.in
                    </a>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-white/40">Find us</p>
                    <p className="mt-2">Dept. of Chemistry, SRMIST, Kattankulathur</p>
                  </div>
                </div>
              </div>
            </div>
            <Link
              href="/opportunities"
              onClick={() => setOpen(false)}
              className="group fixed bottom-6 left-6 inline-flex items-center gap-2 rounded-full bg-teal-300 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white sm:left-12 lg:left-24"
            >
              Join the lab
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
