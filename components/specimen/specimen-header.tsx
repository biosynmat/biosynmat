import type { ReactNode } from "react";
import { Micrograph, type MicrographVariant } from "@/components/specimen/micrograph";
import { Container, Focus, Tag } from "@/components/specimen/primitives";
import { specimenFor } from "@/lib/specimens";
import { cn } from "@/lib/utils";

type SpecimenHeaderProps = {
  href: string;
  title: ReactNode;
  accent?: ReactNode;
  description?: string;
  variant?: MicrographVariant;
  children?: ReactNode;
  className?: string;
};

/** Opening of every inner page: the page's name, and its specimen mounted on a glass slide. */
export function SpecimenHeader({ href, title, accent, description, variant = "field", children, className }: SpecimenHeaderProps) {
  const s = specimenFor(href);
  return (
    <section className={cn("grain relative overflow-hidden bg-void pb-20 pt-32 text-bone sm:pt-40", className)}>
      <div className="graticule-dark absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -right-40 top-10 h-[40rem] w-[40rem] rounded-full opacity-25 blur-[120px]"
        style={{ background: `radial-gradient(closest-side, ${s.hue[0]}, transparent)` }}
      />
      <Container className="relative grid items-end gap-16 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <Focus>
            <Tag color={s.hue[0]} className="text-white/70">
              Specimen {s.code} · {s.label} · Stain: {s.stain}
            </Tag>
          </Focus>
          <Focus delay={0.1}>
            <h1 className="display mt-8 text-[17vw] sm:text-[12vw] lg:text-[8.4vw]">
              {title}
              {accent ? (
                <>
                  {" "}
                  <em style={{ color: s.hue[0], textShadow: `0 0 28px ${s.hue[0]}88` }}>{accent}</em>
                </>
              ) : null}
            </h1>
          </Focus>
          {description ? (
            <Focus delay={0.2}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/65">{description}</p>
            </Focus>
          ) : null}
          {children ? (
            <Focus delay={0.3} className="mt-10">
              {children}
            </Focus>
          ) : null}
          <div className="mt-12 h-44 overflow-hidden rounded-md ring-1 ring-white/10 lg:hidden">
            <Micrograph variant={variant} />
          </div>
        </div>

        <Focus delay={0.25} className="relative hidden lg:block">
          <div className="glass-slide relative flex aspect-[3/1] -rotate-6 overflow-hidden rounded-[6px] transition duration-700 hover:rotate-0">
            <div className="frosted-label flex w-[34%] flex-col justify-between p-4 text-void">
              <span className="hud text-void/55">{s.code}</span>
              <span className="display text-3xl leading-none">{s.label}</span>
              <span className="hud text-void/55">
                {s.stain}
                <br />
                BioSynMat · 2025
              </span>
            </div>
            <div className="relative flex flex-1 items-center justify-center">
              <div className="absolute inset-[10%] border border-white/15" />
              <div className="relative aspect-square h-[84%] overflow-hidden rounded-full ring-1 ring-white/20">
                <Micrograph variant={variant} />
              </div>
            </div>
          </div>
          <p className="hud mt-10 text-right text-white/45">Mounted · 25 × 75 mm · Cover glass No. 1.5</p>
        </Focus>
      </Container>
    </section>
  );
}
