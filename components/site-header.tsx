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
const barLinks = [
  { href: "/research", label: "Research" },
  { href: "/meet-ananya-mishra", label: "The PI" },
  { href: "/team", label: "Team" },
  { href: "/publications", label: "Publications" },
  { href: "/news", label: "News" },
  { href: "/gallery", label: "Gallery" },
];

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
  const rulerWidth = useTransform(progress, [0, 1], ["0%", "100%"]);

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
      {/* Top bar: blends against whatever is underneath, so it reads on dark heroes and light pages alike. */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="relative mx-4 h-2 overflow-hidden sm:mx-6 lg:mx-8">
          <div className="tick-ruler absolute inset-x-0 top-0 h-2 opacity-35" />
          <motion.div className="tick-ruler absolute inset-y-0 left-0 h-2" style={{ width: rulerWidth }} />
        </div>
        <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="BioSynMat home"
            className="pointer-events-auto flex items-center gap-3"
          >
            <span className="font-display text-[1.7rem] leading-none tracking-[-0.01em]">BIOSYNMAT</span>
            <span className="font-mono-ui hidden text-[0.62rem] uppercase leading-tight tracking-[0.08em] opacity-70 md:block">
              Lab · SRMIST
              <br />
              Chennai, IN
            </span>
          </Link>
          <nav
            aria-label="Primary"
            className="font-mono-ui pointer-events-auto mr-[15rem] hidden items-center gap-6 text-[0.7rem] uppercase tracking-[0.08em] lg:flex"
          >
            {barLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="group relative py-1"
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500",
                    isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Right: join button (desktop) and menu toggle (always available) */}
      <div className="fixed right-4 top-[0.9rem] z-[75] flex items-center gap-2 sm:right-6 lg:right-8">
        <Link
          href="/opportunities"
          className={cn(
            "font-mono-ui hidden h-9 items-center rounded-[4px] bg-ink px-4 text-[0.7rem] uppercase tracking-[0.08em] text-white ring-1 ring-white/25 transition-colors hover:bg-teal-300 hover:text-ink lg:inline-flex",
            open && "lg:hidden",
          )}
        >
          Join the lab
        </Link>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          data-cursor={open ? "Close" : "Menu"}
          className={cn(
            "font-mono-ui inline-flex h-9 items-center gap-2 rounded-[4px] px-3 text-[0.7rem] uppercase tracking-[0.08em] transition-colors",
            open ? "bg-white text-ink" : "bg-white/90 text-ink ring-1 ring-black/10 backdrop-blur hover:bg-white",
          )}
        >
          <span className="relative block h-2.5 w-4">
            <span
              className={cn(
                "absolute left-0 h-px w-4 bg-current transition-all duration-500",
                open ? "top-1 rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-px w-4 bg-current transition-all duration-500",
                open ? "top-1 -rotate-45" : "top-2",
              )}
            />
          </span>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="grain fixed inset-0 z-[70] overflow-y-auto bg-ink text-white"
            initial={{ clipPath: "circle(0% at calc(100% - 60px) 36px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 60px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 60px) 36px)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="grid-lines absolute inset-0 opacity-40" />
            <div className="relative grid min-h-full lg:grid-cols-[1.1fr_0.9fr]">
              <nav aria-label="Menu" className="flex flex-col justify-center px-6 pb-28 pt-28 sm:px-12 lg:pl-24">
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
                          <span className="font-mono-ui w-8 shrink-0 text-xs tabular-nums text-white/40">
                            0{index + 1}
                          </span>
                          <span
                            className={cn(
                              "font-display text-[3rem] leading-[0.95] transition-transform duration-500 group-hover:translate-x-4 sm:text-7xl lg:text-[5.2vw]",
                              active ? "text-teal-300" : "",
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
                <p className="mt-6 text-2xl font-medium tracking-tight text-white/80">{blurbs[previewHref]}</p>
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
