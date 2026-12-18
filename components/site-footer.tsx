import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks } from "@/lib/site-data";
import { ProtocellField } from "@/components/fx/protocell-field";
import { Magnetic } from "@/components/fx/magnetic";
import { VelocityMarquee } from "@/components/home/velocity-marquee";

const contact = {
  email: "ananyam@srmist.edu.in",
  secondaryEmail: "ananyaq27@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/W1w41B2wLas4V69D7",
  institutionUrl: "https://www.srmist.edu.in/",
  address:
    "Department of Chemistry, SRM Institute of Science and Technology, SRM Nagar, Kattankulathur, Tamil Nadu 603203",
};

/** The closing scene: a living field, one big invitation, and the essentials in a single line. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  const links = [...navLinks, { href: "/research/funding", label: "Funding" }];

  return (
    <footer className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      <ProtocellField density={0.7} className="-z-10 opacity-80" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/20 blur-[140px]" />

      <div className="border-b border-white/10 py-5 text-white/30">
        <VelocityMarquee
          items={["Nature as the blueprint", "Science as the tool", "BioSynMat Lab", "SRMIST Chennai"]}
          baseVelocity={2}
          className="font-display text-3xl italic sm:text-5xl"
        />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-5 py-24 text-center">
        <p className="eyebrow text-glow">Let&apos;s build life-like matter</p>
        <h2 className="font-display mt-6 text-[17vw] leading-[0.85] tracking-[-0.03em] sm:text-[12vw]">
          Say <em className="text-gradient">hello.</em>
        </h2>
        <Magnetic strength={0.5} className="mt-12 inline-block">
          <a
            href={`mailto:${contact.email}`}
            data-cursor="Email"
            className="group relative inline-flex h-40 w-40 items-center justify-center rounded-full bg-teal-300 text-ink transition-transform duration-500 hover:scale-110 sm:h-48 sm:w-48"
          >
            <span className="animate-pulse-ring absolute inset-0 rounded-full border border-teal-300" />
            <span className="flex flex-col items-center gap-1 text-sm font-semibold">
              <ArrowUpRight className="h-7 w-7 transition duration-500 group-hover:rotate-45" />
              Write to us
            </span>
          </a>
        </Magnetic>
        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-slate-300">
          <a href={`mailto:${contact.email}`} className="hover:text-glow">
            {contact.email}
          </a>
          <a href={`mailto:${contact.secondaryEmail}`} className="hover:text-glow">
            {contact.secondaryEmail}
          </a>
          <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-glow">
            View on Google Maps ↗
          </a>
        </div>
        <p className="mt-3 max-w-xl text-xs leading-relaxed text-slate-500">{contact.address}</p>
      </div>

      <div className="border-t border-white/10">
        <div className="flex flex-col gap-6 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-xs uppercase tracking-[0.18em] text-slate-400">
            {links.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-5 text-xs text-slate-500">
            <a
              href={contact.institutionUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit SRM Institute of Science and Technology website"
              className="inline-flex rounded-xl bg-white px-2 py-1"
            >
              <Image src="/srm.png" alt="SRM Institute logo" width={120} height={42} className="h-8 w-auto object-contain" />
            </a>
            <p>© {year} BioSynMat Lab</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
