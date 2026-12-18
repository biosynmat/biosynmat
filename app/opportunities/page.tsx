import type { Metadata } from "next";
import { PageHero } from "@/components/fx/page-hero";
import { Container } from "@/components/fx/container";
import { Reveal } from "@/components/fx/reveal";
import {
  AlertTriangle,
  ArrowUpRight,
  BriefcaseBusiness,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Opportunities",
  description:
    "Openings and contact details for internships and research opportunities at BioSynMat Lab, SRM Institute of Science and Technology.",
  keywords: ["SRM research opportunities", "BioSynMat internships", "Ananya Mishra lab"],
  alternates: {
    canonical: "/opportunities",
  },
};

const positions = [
  {
    icon: GraduationCap,
    title: "PhD positions",
    text: "Please contact us via email to find out about current and upcoming PhD openings in the BioSynMat Lab.",
  },
  {
    icon: FlaskConical,
    title: "Postdoctoral positions",
    text: "Candidates interested in postdoctoral opportunities are encouraged to contact us via email with their CV, research interests, and a brief statement of motivation.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Internship",
    text: "Students interested in completing their bachelor's or master's internship/thesis at the BioSynMat Lab are encouraged to send a brief summary of their research interests along with their CV via email.",
  },
];

export default function OpportunitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Opportunities"
        title="Build protocells"
        accent="with us."
        description="Interested in becoming part of our research team? We invite motivated candidates to join us. This page is updated frequently with new openings."
      >
        <a
          href="mailto:ananyam@srmist.edu.in"
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-300 px-7 py-4 text-sm font-semibold text-ink transition hover:shadow-[0_0_40px_rgba(94,234,212,0.6)]"
        >
          <Mail className="h-4 w-4" />
          Email ananyam@srmist.edu.in
          <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </PageHero>

      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <div className="border-t border-ink/15">
            {positions.map((position, index) => (
              <Reveal key={position.title} delay={index * 0.08}>
                <div className="group relative isolate grid gap-6 overflow-hidden border-b border-ink/15 py-12 md:grid-cols-[6rem_1fr_1.1fr] md:items-center md:gap-12">
                  <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-white transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100" />
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-ink text-glow transition duration-700 group-hover:rotate-[360deg] group-hover:bg-teal-300 group-hover:text-ink">
                    <position.icon className="h-7 w-7" />
                  </span>
                  <h2 className="font-display text-5xl leading-none text-ink transition-transform duration-500 group-hover:translate-x-3 sm:text-6xl lg:text-7xl">
                    {position.title}
                  </h2>
                  <p className="max-w-lg text-base leading-relaxed text-slate-600">{position.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-8 flex gap-4 rounded-[1.5rem] border border-amber-200 bg-amber-50 p-6 text-amber-900">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <p className="text-sm leading-relaxed">
                <span className="font-semibold">Important: </span>
                Please ensure that your email includes a clear and relevant subject describing the purpose of your
                message, as emails without a proper subject may be filtered and might not receive a response.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow text-teal-700">Contact and location</p>
            <h2 className="font-display mt-4 text-5xl leading-[1.05] text-ink sm:text-6xl">
              Come say <em className="text-gradient-dark">hello.</em>
            </h2>
            <div className="mt-8 space-y-6">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </p>
                <a href="mailto:ananyam@srmist.edu.in" className="mt-2 block text-lg text-ink underline decoration-teal-300 underline-offset-4 hover:decoration-teal-600">
                  ananyam@srmist.edu.in
                </a>
                <a href="mailto:ananyaq27@gmail.com" className="mt-1 block text-lg text-ink underline decoration-teal-300 underline-offset-4 hover:decoration-teal-600">
                  ananyaq27@gmail.com
                </a>
              </div>
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  <MapPin className="h-3.5 w-3.5" />
                  Address
                </p>
                <p className="mt-2 text-base leading-relaxed text-slate-700">
                  Department of Chemistry, SRM Institute of Science and Technology, SRM Nagar, Kattankulathur, Tamil
                  Nadu 603203
                </p>
                <a
                  href="https://maps.app.goo.gl/W1w41B2wLas4V69D7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 shadow-[0_40px_80px_-40px_rgba(6,18,26,0.5)]">
              <iframe
                title="Department of Chemistry, SRMIST map"
                src="https://www.google.com/maps?q=Department%20of%20Chemistry%2C%20SRM%20Institute%20of%20Science%20and%20Technology%2C%20SRM%20Nagar%2C%20Kattankulathur%2C%20Tamil%20Nadu%20603203&output=embed"
                width="100%"
                height="440"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
