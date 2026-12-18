"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/fx/magnetic";

type PiRevealProps = {
  name: string;
  image: string;
  intro: string;
};

/** The PI's portrait grows out of a single cell as you scroll; the name slides across behind it. */
export function PiReveal({ name, image, intro }: PiRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const clip = useTransform(scrollYProgress, [0.1, 0.45], ["circle(8% at 50% 50%)", "circle(75% at 50% 50%)"]);
  const imgScale = useTransform(scrollYProgress, [0.1, 0.6], [1.35, 1]);
  const nameX = useTransform(scrollYProgress, [0, 1], ["20%", "-45%"]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 220]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-paper py-28 sm:py-40">
      <motion.p
        aria-hidden="true"
        style={reduce ? undefined : { x: nameX }}
        className="font-display pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[26vw] leading-none text-ink/[0.05]"
      >
        {name} · {name}
      </motion.p>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
          <motion.svg
            viewBox="0 0 200 200"
            className="absolute -inset-[8%] h-[116%] w-[116%]"
            style={reduce ? undefined : { rotate: ringRotate }}
            aria-hidden="true"
          >
            <defs>
              <path id="pi-ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
            </defs>
            <text fontSize="7.2" letterSpacing="3.2" fill="#0f766e" fontFamily="ui-sans-serif, system-ui" fontWeight="600">
              <textPath href="#pi-ring">
                PRINCIPAL INVESTIGATOR · INSPIRE FACULTY FELLOW · MARIE SKŁODOWSKA-CURIE FELLOW ·
              </textPath>
            </text>
          </motion.svg>
          <motion.div
            className="absolute inset-0 overflow-hidden rounded-full bg-ink"
            style={reduce ? undefined : { clipPath: clip }}
          >
            <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: imgScale }}>
              <Image src={image} alt={`Portrait of ${name}`} fill sizes="(min-width: 1024px) 30rem, 90vw" className="object-cover object-top" />
            </motion.div>
          </motion.div>
        </div>

        <div className="relative">
          <p className="eyebrow text-teal-700">Principal investigator</p>
          <h2 className="font-display mt-5 text-6xl leading-[0.95] text-ink sm:text-8xl">
            Dr. Ananya <em className="text-gradient-dark">Mishra</em>
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-slate-600">{intro}</p>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Trained in supramolecular chemistry at JNCASR and in protocell engineering as a Marie Skłodowska-Curie
            Fellow with Stephen Mann FRS, she now leads BioSynMat&apos;s work on programmable, communicating synthetic
            cells.
          </p>
          <Magnetic className="mt-10 inline-block">
            <Link
              href="/meet-ananya-mishra"
              data-cursor="Meet"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              Read her story
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
