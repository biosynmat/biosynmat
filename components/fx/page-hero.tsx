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

/** Opening scene for every inner page: a giant condensed title on the light canvas, then a dark living band. */
export function PageHero({ eyebrow, title, accent, description, children, className }: PageHeroProps) {
  return (
    <section className={cn("relative bg-paper pt-28 text-ink sm:pt-36", className)}>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="font-mono-ui flex items-center justify-between text-[0.68rem] uppercase tracking-[0.08em] text-ink/55">
          <p className="eyebrow text-ink">{eyebrow}</p>
          <p className="hidden sm:block">BioSynMat Lab · SRMIST</p>
        </div>
        <h1 className="font-display mt-6 text-[15vw] leading-[0.86] sm:text-[10.5vw] lg:text-[8.4vw]">
          <SplitWords text={title} />
          {accent ? (
            <>
              {" "}
              <SplitWords text={accent} wordClassName="text-[#a3a3a3]" delay={0.15} />
            </>
          ) : null}
        </h1>
        <div className="mt-10 grid gap-6 border-t border-ink/10 pt-6 md:grid-cols-2 md:items-start">
          {description ? <p className="font-head max-w-xl text-xl text-ink/70 sm:text-2xl">{description}</p> : <span />}
          {children ? <div className="md:justify-self-end">{children}</div> : null}
        </div>
      </div>

      {/* dark living band */}
      <div className="mt-12 px-4 sm:px-6 lg:px-8">
        <div className="relative isolate h-[34vh] min-h-[220px] overflow-hidden rounded-md bg-[#05090c] text-white sm:h-[42vh]">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_70%_50%,rgba(20,184,166,0.18),transparent_70%)]" />
          <ProtocellField density={0.7} className="-z-10 opacity-90" />
          <div className="font-mono-ui pointer-events-none absolute inset-x-0 top-0 flex justify-between p-4 text-[0.65rem] uppercase tracking-[0.08em] text-white/70 sm:p-5">
            <span>Designed by nature</span>
            <span>Built in the lab</span>
          </div>
          <div className="font-mono-ui pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-[0.65rem] uppercase tracking-[0.08em] text-white/70 sm:p-5">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              {eyebrow}
            </span>
            <span>Scroll ↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
