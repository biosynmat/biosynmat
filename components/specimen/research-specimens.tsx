"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Micrograph, schemeVariant } from "@/components/specimen/micrograph";
import { Eyepiece } from "@/components/specimen/primitives";
import { cn } from "@/lib/utils";

type Scheme = { id: string; title: string; summary: string };

const scales = ["10 µm", "25 µm", "100 µm", "40 µm"];
const stains = ["Ex 405 · particles", "Ex 561 · signals", "Ex 488 · tissue", "Ex 561 · living cell"];

function Plate({ scheme, index }: { scheme: Scheme; index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [index % 2 ? 120 : 40, index % 2 ? -120 : -40]);
  const rotate = useTransform(scrollYProgress, [0, 1], [index % 2 ? 8 : -8, index % 2 ? -8 : 8]);

  return (
    <motion.div ref={ref} style={reduce ? undefined : { y }} className={cn("relative", index % 2 ? "lg:mt-56" : "")}>
      <Link href={`/research#${scheme.id}`} data-cursor="Examine" className="group block">
        <motion.div style={reduce ? undefined : { rotate }}>
          <Eyepiece className="w-full transition duration-700 group-hover:scale-[1.03]" label={`Fig. ${index + 1} · ${stains[index]}`} scale={scales[index]}>
            <div className="h-full w-full transition duration-[1.2s] group-hover:scale-125">
              <Micrograph variant={schemeVariant[scheme.id] ?? "field"} />
            </div>
          </Eyepiece>
        </motion.div>
        <div className="mt-16 grid grid-cols-[auto_1fr] gap-x-5">
          <span className="hud pt-3 text-gfp">0{index + 1}</span>
          <div>
            <h3 className="display text-4xl leading-[0.95] text-bone sm:text-5xl">{scheme.title}</h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">{scheme.summary}</p>
            <span className="hud mt-5 inline-flex items-center gap-2 text-white/80 transition group-hover:text-gfp">
              Examine the specimen <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:rotate-45" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/** The four research themes as four live specimens under four eyepieces. */
export function ResearchSpecimens({ schemes }: { schemes: Scheme[] }) {
  return (
    <div className="grid gap-x-[8vw] gap-y-28 md:grid-cols-2">
      {schemes.map((scheme, index) => (
        <Plate key={scheme.id} scheme={scheme} index={index} />
      ))}
    </div>
  );
}
