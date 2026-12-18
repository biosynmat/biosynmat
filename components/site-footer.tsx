import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { navLinks } from "@/lib/site-data";

const contact = {
  email: "ananyam@srmist.edu.in",
  secondaryEmail: "ananyaq27@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/W1w41B2wLas4V69D7",
  institutionUrl: "https://www.srmist.edu.in/",
  address:
    "Department of Chemistry, SRM Institute of Science and Technology, SRM Nagar, Kattankulathur, Tamil Nadu 603203",
};

export function SiteFooter() {
  const year = new Date().getFullYear();
  const footerNavLinks = [...navLinks, { href: "/research/funding", label: "Funding" }];

  return (
    <footer className="grain relative isolate overflow-hidden bg-ink text-white">
      <div className="grid-lines absolute inset-0 -z-10 opacity-40" />
      <div className="absolute -left-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-teal-500/20 blur-[120px]" />
      <div className="absolute -right-40 top-0 -z-10 h-[360px] w-[360px] rounded-full bg-orange-400/10 blur-[120px]" />

      <div className="mx-auto w-full max-w-7xl px-5 pt-20 sm:px-8 sm:pt-28">
        <div className="flex flex-col gap-10 border-b border-white/10 pb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-glow">Let&apos;s build life-like matter</p>
            <h2 className="font-display mt-5 text-5xl leading-[1.02] sm:text-7xl">
              Curious about <em className="text-gradient">protocells?</em>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/opportunities"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-teal-200"
            >
              Join the lab
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
            >
              <Mail className="h-4 w-4" />
              Write to us
            </a>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
          <section className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
                <Image src="/logo.svg" alt="BioSynMat logo" width={56} height={56} className="h-11 w-11 object-contain" />
              </span>
              <span className="text-lg font-semibold tracking-[0.28em]">BIOSYNMAT</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              BioSynMat Lab develops bioinspired synthetic materials and protocell systems to study
              communication, organization, and emergent behavior.
            </p>
          </section>

          <section>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Explore</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-1">
              {footerNavLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-300 transition hover:text-glow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Contact</h2>
            <div className="mt-5 space-y-3">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-glow" />
                {contact.email}
              </a>
              <a
                href={`mailto:${contact.secondaryEmail}`}
                className="flex items-center gap-2 text-sm text-slate-300 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-glow" />
                {contact.secondaryEmail}
              </a>
              <p className="text-sm leading-relaxed text-slate-400">{contact.address}</p>
              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-glow transition hover:text-white"
              >
                <MapPin className="h-4 w-4" />
                View on Google Maps
              </a>
            </div>
          </section>

          <section>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Affiliation</h2>
            <a
              href={contact.institutionUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit SRM Institute of Science and Technology website"
              className="mt-5 inline-flex rounded-2xl bg-white p-3 transition hover:scale-[1.02]"
            >
              <Image src="/srm.png" alt="SRM Institute logo" width={180} height={64} className="h-12 w-auto object-contain" />
            </a>
          </section>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="font-display outline-word -mb-[0.22em] whitespace-nowrap text-center text-[22vw] leading-none">
          BioSynMat
        </p>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Copyright © {year} BioSynMat Lab. All rights reserved.</p>
          <a
            href={contact.institutionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition hover:text-slate-300"
          >
            SRM Institute of Science and Technology
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
