import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProtocellField } from "@/components/fx/protocell-field";
import { Magnetic } from "@/components/fx/magnetic";
import { GooDroplets } from "@/components/home/goo-droplets";

const contact = {
  email: "ananyam@srmist.edu.in",
  secondaryEmail: "ananyaq27@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/W1w41B2wLas4V69D7",
  institutionUrl: "https://www.srmist.edu.in/",
  address:
    "Department of Chemistry, SRM Institute of Science and Technology, SRM Nagar, Kattankulathur, Tamil Nadu 603203",
};

const columns = [
  {
    title: "Lab",
    links: [
      { href: "/meet-ananya-mishra", label: "The PI" },
      { href: "/team", label: "Team" },
      { href: "/gallery", label: "Gallery" },
      { href: "/opportunities", label: "Join us" },
    ],
  },
  {
    title: "Science",
    links: [
      { href: "/research", label: "Research" },
      { href: "/publications", label: "Publications" },
      { href: "/research/funding", label: "Funding" },
      { href: "/news", label: "News" },
    ],
  },
];

/** The closing scene: a protocell eclipsed by a halftone corona, with the essentials laid over it. */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#05090c] text-white">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(80%_60%_at_50%_45%,#0f2a33_0%,#05090c_70%)]" />
      <ProtocellField density={0.55} className="-z-10 opacity-60" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[linear-gradient(to_top,rgba(251,146,60,0.18),transparent)]" />

      {/* eclipse */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[34%] -z-10 h-[78vmin] w-[78vmin] sm:top-[44%] -translate-x-1/2 -translate-y-1/2">
        <div className="halftone-ring art-spin-slow absolute inset-0 rounded-full bg-[radial-gradient(circle,#fff_42%,rgba(255,255,255,0.85)_50%,rgba(255,255,255,0)_70%)]" />
        <div className="absolute inset-[22%] overflow-hidden rounded-full bg-[#05090c] shadow-[0_0_80px_20px_rgba(255,255,255,0.35)]">
          <GooDroplets className="h-full w-full" />
        </div>
      </div>

      <div className="px-4 pt-28 sm:px-6 lg:px-8">
        <div className="font-mono-ui flex justify-between text-[0.68rem] uppercase tracking-[0.08em] text-white/60">
          <span>Let&apos;s build life-like matter</span>
          <span>Kattankulathur · Chennai</span>
        </div>
      </div>

      <div className="mt-auto grid gap-10 px-4 pb-8 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8">
        <div>
          <h2 className="font-display text-[16vw] leading-[0.85] sm:text-[9vw] lg:text-[6.5vw]">
            Say hello<span className="text-white/40">.</span>
          </h2>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/75">
            <Magnetic strength={0.3} className="inline-block">
              <a
                href={`mailto:${contact.email}`}
                data-cursor="Email"
                className="inline-flex items-center gap-2 rounded-[4px] bg-white px-4 py-3 text-sm font-medium text-ink transition hover:bg-teal-300"
              >
                {contact.email}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
            <a href={`mailto:${contact.secondaryEmail}`} className="hover:text-white">
              {contact.secondaryEmail}
            </a>
            <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              View on Google Maps ↗
            </a>
          </div>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-white/45">{contact.address}</p>
        </div>

        <nav aria-label="Footer" className="flex gap-12 text-sm">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="font-medium text-white">{column.title}</p>
              <ul className="mt-3 space-y-1.5 text-white/65">
                {column.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="font-mono-ui flex flex-col gap-4 border-t border-white/10 px-4 py-5 text-[0.65rem] uppercase tracking-[0.08em] text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {year} BioSynMat Lab · All rights reserved</p>
        <a
          href={contact.institutionUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit SRM Institute of Science and Technology website"
          className="inline-flex w-fit rounded-[4px] bg-white px-2 py-1"
        >
          <Image src="/srm.png" alt="SRM Institute logo" width={120} height={42} className="h-7 w-auto object-contain" />
        </a>
      </div>
    </footer>
  );
}
