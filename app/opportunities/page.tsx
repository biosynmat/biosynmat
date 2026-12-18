import type { Metadata } from "next";
import { AlertTriangle, ArrowUpRight, ExternalLink, Mail, MapPin } from "lucide-react";
import { Micrograph, type MicrographVariant } from "@/components/specimen/micrograph";
import { Container, Focus, Tag } from "@/components/specimen/primitives";
import { SpecimenHeader } from "@/components/specimen/specimen-header";

export const metadata: Metadata = {
  title: "Opportunities",
  description:
    "Openings and contact details for internships and research opportunities at BioSynMat Lab, SRM Institute of Science and Technology.",
  keywords: ["SRM research opportunities", "BioSynMat internships", "Ananya Mishra lab"],
  alternates: {
    canonical: "/opportunities",
  },
};

const positions: { title: string; text: string; bench: string; variant: MicrographVariant; color: string }[] = [
  {
    title: "PhD positions",
    text: "Please contact us via email to find out about current and upcoming PhD openings in the BioSynMat Lab.",
    bench: "Bench 01",
    variant: "architecture",
    color: "#7cffb2",
  },
  {
    title: "Postdoctoral positions",
    text: "Candidates interested in postdoctoral opportunities are encouraged to contact us via email with their CV, research interests, and a brief statement of motivation.",
    bench: "Bench 02",
    variant: "communication",
    color: "#ff4f8b",
  },
  {
    title: "Internship",
    text: "Students interested in completing their bachelor's or master's internship/thesis at the BioSynMat Lab are encouraged to send a brief summary of their research interests along with their CV via email.",
    bench: "Bench 03",
    variant: "biohybrid",
    color: "#7b8cff",
  },
];

export default function OpportunitiesPage() {
  return (
    <>
      <SpecimenHeader
        href="/opportunities"
        title="Build protocells"
        accent="with us."
        description="Interested in becoming part of our research team? We invite motivated candidates to join us. This page is updated frequently with new openings."
        variant="biohybrid"
      >
        <a
          href="mailto:ananyam@srmist.edu.in"
          data-cursor="Write"
          className="group inline-flex items-center gap-3 rounded-full bg-gfp px-6 py-4 font-medium text-void transition hover:bg-bone"
        >
          <Mail className="h-4 w-4" />
          Email ananyam@srmist.edu.in
          <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
        </a>
      </SpecimenHeader>

      {/* Open benches */}
      <section className="grain relative overflow-hidden bg-void pb-28 text-bone sm:pb-36">
        <Container>
          <Tag className="text-white/60">Open benches · {positions.length}</Tag>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {positions.map((position, index) => (
              <Focus key={position.title} delay={index * 0.1} as="article">
                <div className="group flex h-full flex-col overflow-hidden rounded-md bg-void-2 ring-1 ring-white/10 transition duration-500 hover:ring-white/30">
                  <div className="relative h-56 overflow-hidden">
                    <div className="h-full w-full transition duration-[1.2s] group-hover:scale-110">
                      <Micrograph variant={position.variant} />
                    </div>
                    <span className="hud absolute left-4 top-4 flex items-center gap-2 text-white/80">
                      <span className="blink h-1.5 w-1.5 rounded-full" style={{ background: position.color }} />
                      {position.bench} · Open
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h2 className="display text-5xl leading-[0.95]">{position.title}</h2>
                    <p className="mt-5 flex-1 text-base leading-relaxed text-white/65">{position.text}</p>
                    <a
                      href={`mailto:ananyam@srmist.edu.in?subject=${encodeURIComponent(`Application: ${position.title}`)}`}
                      className="hud mt-8 inline-flex items-center gap-2 transition hover:text-gfp"
                      style={{ color: position.color }}
                    >
                      Apply by email <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </Focus>
            ))}
          </div>

          <Focus className="mt-6">
            <div className="flex gap-4 rounded-md border border-[#ffb86b]/40 bg-[#ffb86b]/10 p-6 text-[#ffd9ad]">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <p className="text-sm leading-relaxed">
                <span className="font-semibold">Important: </span>
                Please ensure that your email includes a clear and relevant subject describing the purpose of your
                message, as emails without a proper subject may be filtered and might not receive a response.
              </p>
            </div>
          </Focus>
        </Container>
      </section>

      {/* Contact + map */}
      <section className="graticule bg-bone py-28 text-void sm:py-36">
        <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Tag color="#d0175f" className="text-void/60">
              Contact and location
            </Tag>
            <h2 className="display mt-8 text-6xl sm:text-8xl">
              Come say <em className="text-[#d0175f]">hello.</em>
            </h2>
            <div className="mt-10 space-y-8">
              <div>
                <p className="hud inline-flex items-center gap-1.5 text-void/55">
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </p>
                <a href="mailto:ananyam@srmist.edu.in" className="display mt-2 block text-3xl underline decoration-void/20 underline-offset-4 hover:decoration-[#d0175f]">
                  ananyam@srmist.edu.in
                </a>
                <a href="mailto:ananyaq27@gmail.com" className="display mt-1 block text-3xl underline decoration-void/20 underline-offset-4 hover:decoration-[#d0175f]">
                  ananyaq27@gmail.com
                </a>
              </div>
              <div>
                <p className="hud inline-flex items-center gap-1.5 text-void/55">
                  <MapPin className="h-3.5 w-3.5" />
                  Address
                </p>
                <p className="mt-2 max-w-md text-lg leading-relaxed text-void/75">
                  Department of Chemistry, SRM Institute of Science and Technology, SRM Nagar, Kattankulathur, Tamil
                  Nadu 603203
                </p>
                <a
                  href="https://maps.app.goo.gl/W1w41B2wLas4V69D7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hud mt-4 inline-flex items-center gap-1.5 text-[#d0175f] hover:text-void"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
          <Focus>
            <div className="relative overflow-hidden rounded-md ring-1 ring-void/15">
              <iframe
                title="Department of Chemistry, SRMIST map"
                src="https://www.google.com/maps?q=Department%20of%20Chemistry%2C%20SRM%20Institute%20of%20Science%20and%20Technology%2C%20SRM%20Nagar%2C%20Kattankulathur%2C%20Tamil%20Nadu%20603203&output=embed"
                width="100%"
                height="480"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block grayscale-[0.6]"
              />
              <div className="hud pointer-events-none absolute left-4 top-4 rounded-full bg-void px-3 py-1.5 text-bone">12.8231° N · 80.0444° E</div>
            </div>
          </Focus>
        </Container>
      </section>
    </>
  );
}
