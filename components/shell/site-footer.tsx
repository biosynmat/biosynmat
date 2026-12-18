"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Micrograph } from "@/components/specimen/micrograph";
import { Eyepiece } from "@/components/specimen/primitives";
import { contact, specimenFor } from "@/lib/specimens";

const columns = [
  {
    title: "The lab",
    links: [
      { href: "/meet-ananya-mishra", label: "The PI" },
      { href: "/team", label: "Team" },
      { href: "/gallery", label: "Gallery" },
      { href: "/opportunities", label: "Join us" },
    ],
  },
  {
    title: "The science",
    links: [
      { href: "/research", label: "Research" },
      { href: "/publications", label: "Publications" },
      { href: "/research/funding", label: "Funding" },
      { href: "/news", label: "News" },
    ],
  },
];

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const current = specimenFor(pathname);
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative overflow-hidden bg-void text-bone">
      <div className="graticule-dark absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[96rem] px-5 pt-28 sm:px-8 lg:px-12">
        <p className="hud flex justify-between text-white/50">
          <span>End of observation · {current.code}</span>
          <span>{contact.coords}</span>
        </p>

        <div className="mt-16 grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h2 className="display text-[17vw] sm:text-[11vw] lg:text-[7.8vw]">
              Let&apos;s look
              <br />
              closer, <em className="stain-gfp glow-gfp">together.</em>
            </h2>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={`mailto:${contact.email}`}
                data-cursor="Write"
                className="group inline-flex items-center gap-3 rounded-full bg-gfp px-6 py-4 font-medium text-void transition hover:bg-bone"
              >
                {contact.email}
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={`mailto:${contact.secondaryEmail}`} className="text-white/70 underline-offset-4 hover:text-bone hover:underline">
                {contact.secondaryEmail}
              </a>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/50">{contact.address}</p>
            <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="hud mt-3 inline-block text-gfp hover:text-bone">
              Open in Google Maps ↗
            </a>
          </div>

          <Eyepiece className="mx-auto w-full max-w-[30rem]" label="Live · Kattankulathur" scale="20 µm">
            <Micrograph variant="tissue" speed={0.7} />
          </Eyepiece>
        </div>

        <div className="mt-28 grid gap-10 border-t border-white/10 pt-10 sm:grid-cols-[1fr_auto_auto] sm:gap-16">
          <p className="max-w-sm text-sm leading-relaxed text-white/50">
            BioSynMat Lab engineers protocells as minimal models of life, at the Department of Chemistry, SRM Institute of
            Science and Technology.
          </p>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="hud text-white/45">{column.title}</p>
              <ul className="mt-4 space-y-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="display text-2xl text-bone/85 transition hover:text-gfp">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="hud mt-16 flex flex-col gap-4 border-t border-white/10 py-6 text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} BioSynMat Lab · All rights reserved</p>
          <a
            href={contact.institutionUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit SRM Institute of Science and Technology website"
            className="inline-flex w-fit rounded-md bg-bone px-2 py-1"
          >
            <Image src="/srm.png" alt="SRM Institute logo" width={120} height={42} className="h-7 w-auto object-contain" />
          </a>
        </div>
      </div>
    </footer>
  );
}
