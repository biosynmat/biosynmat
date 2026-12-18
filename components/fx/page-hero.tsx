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

/** Dark, living banner used at the top of every inner page. */
export function PageHero({ eyebrow, title, accent, description, children, className }: PageHeroProps) {
  return (
    <section className={cn("grain relative isolate overflow-hidden bg-ink text-white", className)}>
      <div className="grid-lines absolute inset-0 -z-10 opacity-60" />
      <div className="animate-blob absolute -left-32 -top-40 -z-10 h-[480px] w-[480px] rounded-full bg-teal-500/25 blur-[110px]" />
      <div className="animate-blob absolute -right-24 top-10 -z-10 h-[380px] w-[380px] rounded-full bg-orange-400/15 blur-[110px] [animation-delay:-6s]" />
      <ProtocellField density={0.45} className="-z-10 opacity-70" interactive={false} />
      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pb-20 sm:pt-44">
        <p className="eyebrow text-glow">{eyebrow}</p>
        <h1 className="font-display mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">
          <SplitWords text={title} />
          {accent ? (
            <>
              {" "}
              <SplitWords text={accent} wordClassName="text-gradient italic" delay={0.15} />
            </>
          ) : null}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{description}</p>
        ) : null}
        {children}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-teal-300/40 to-transparent" />
    </section>
  );
}
