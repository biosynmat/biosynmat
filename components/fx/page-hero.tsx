import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ProtocellField } from "@/components/fx/protocell-field";
import { SplitWords } from "@/components/fx/reveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
};

/** Full-screen opening scene for every inner page: oversized title, living field, spinning badge. */
export function PageHero({ eyebrow, title, accent, description, children, className }: PageHeroProps) {
  return (
    <section className={cn("grain relative isolate flex min-h-[88svh] flex-col overflow-hidden bg-ink text-white", className)}>
      <div className="grid-lines absolute inset-0 -z-10 opacity-40" />
      <div className="animate-blob absolute -left-32 -top-40 -z-10 h-[560px] w-[560px] rounded-full bg-teal-500/25 blur-[120px]" />
      <div className="animate-blob absolute -right-24 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-orange-400/15 blur-[120px] [animation-delay:-6s]" />
      <ProtocellField density={0.6} className="-z-10 opacity-80" />

      {/* rotating badge */}
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="art-spin-slow absolute right-[6vw] top-[22vh] hidden h-40 w-40 text-white/50 md:block"
      >
        <defs>
          <path id="hero-badge" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
        </defs>
        <text fontSize="13" letterSpacing="6" fill="currentColor" fontFamily="ui-sans-serif, system-ui">
          <textPath href="#hero-badge">{`${eyebrow.toUpperCase()} · SCROLL · EXPLORE · `}</textPath>
        </text>
        <circle cx="100" cy="100" r="10" fill="#5eead4" />
      </svg>

      <div className="mt-auto w-full px-5 pb-12 pt-36 sm:px-8 lg:px-[6vw] lg:pb-16">
        <p className="eyebrow text-glow">{eyebrow}</p>
        <h1 className="font-display mt-5 max-w-[95rem] text-[14vw] leading-[0.88] tracking-[-0.03em] sm:text-[11vw] lg:text-[8.5vw]">
          <SplitWords text={title} />
          {accent ? (
            <>
              {" "}
              <SplitWords text={accent} wordClassName="text-gradient italic pr-[0.06em]" delay={0.15} />
            </>
          ) : null}
        </h1>
        <div className="mt-8 flex flex-col gap-6 border-t border-white/10 pt-6 md:flex-row md:items-start md:justify-between">
          {description ? <p className="max-w-xl text-lg leading-relaxed text-slate-300">{description}</p> : null}
          {children ? <div className="shrink-0">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
