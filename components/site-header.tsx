"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const CTA_HREF = "/opportunities";

export function SiteHeader() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  // Close the mobile menu whenever the route changes
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false);
  }

  const isAdmin = pathname.startsWith("/admin");
  const solid = scrolled || isAdmin;

  const desktopLinks = navLinks.filter(
    (item) => item.href !== "/" && item.href !== "/news" && item.href !== CTA_HREF,
  );

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/meet-ananya-mishra")
      return pathname === "/meet-ananya-mishra" || pathname === "/meet-pi";
    if (href === "/opportunities")
      return pathname === "/opportunities" || pathname === "/oppturnities";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEscape);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEscape);
      window.removeEventListener("resize", onResize);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-teal-400 via-cyan-300 to-orange-300"
        style={{ scaleX: progress }}
      />
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={cn(
            "mx-auto flex w-full max-w-7xl items-center gap-4 rounded-full border px-3 py-2 transition-all duration-500 sm:px-4",
            solid
              ? "border-slate-200/70 bg-white/75 text-ink shadow-[0_12px_40px_-12px_rgba(6,18,26,0.25)] backdrop-blur-xl"
              : "border-white/10 bg-white/[0.04] text-white backdrop-blur-md",
          )}
        >
          <Link href="/" className="group inline-flex shrink-0 items-center gap-3" aria-label="BioSynMat home">
            <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-black/5">
              <Image src="/logo.svg" alt="" width={40} height={40} className="h-8 w-8 object-contain transition duration-500 group-hover:rotate-[20deg]" />
            </span>
            <span className="text-sm font-semibold tracking-[0.28em]">BIOSYNMAT</span>
          </Link>

          <nav aria-label="Primary" className="ml-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {desktopLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors",
                        active
                          ? solid
                            ? "text-white"
                            : "text-ink"
                          : solid
                            ? "text-slate-600 hover:text-ink"
                            : "text-white/75 hover:text-white",
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="nav-active-pill"
                          className={cn("absolute inset-0 rounded-full", solid ? "bg-ink" : "bg-white")}
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      ) : null}
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href={CTA_HREF}
            className={cn(
              "group ml-auto hidden items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition lg:ml-2 lg:inline-flex",
              "bg-gradient-to-r from-teal-400 to-cyan-300 text-ink hover:shadow-[0_0_30px_rgba(94,234,212,0.55)]",
            )}
          >
            Join the lab
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className={cn(
              "ml-auto inline-flex h-10 w-10 items-center justify-center rounded-full transition lg:hidden",
              solid ? "bg-ink text-white" : "bg-white text-ink",
            )}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink text-white"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 36px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 36px)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="grid-lines absolute inset-0 opacity-50" />
            <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-teal-500/30 blur-[100px]" />
            <div className="relative flex items-center justify-between px-6 pt-6">
              <span className="text-sm font-semibold tracking-[0.28em]">BIOSYNMAT</span>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Mobile Primary" className="relative flex-1 px-6 py-10">
              <ul className="space-y-1">
                {navLinks.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + index * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={cn(
                        "font-display flex items-baseline gap-4 py-1.5 text-4xl sm:text-5xl",
                        isActive(item.href) ? "text-gradient italic" : "text-white/85",
                      )}
                    >
                      <span className="font-sans text-xs tabular-nums text-white/40">0{index + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <p className="relative px-6 pb-8 text-sm text-white/50">
              Nature as the blueprint, science as the tool.
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
