/** Every page is a specimen on a slide: a number, a stain and a one-line note. */
export type Specimen = {
  href: string;
  label: string;
  code: string;
  stain: string;
  note: string;
  hue: [string, string];
};

export const specimens: Specimen[] = [
  { href: "/", label: "Home", code: "BSM-00", stain: "Overview", note: "Life, built from the bottom up.", hue: ["#7cffb2", "#7b8cff"] },
  { href: "/research", label: "Research", code: "BSM-01", stain: "GFP · RFP", note: "Four questions about synthetic life.", hue: ["#7cffb2", "#ff4f8b"] },
  { href: "/meet-ananya-mishra", label: "The PI", code: "BSM-02", stain: "Portrait", note: "Dr. Ananya Mishra and her journey.", hue: ["#ff4f8b", "#ffb86b"] },
  { href: "/team", label: "Team", code: "BSM-03", stain: "Live cells", note: "The people building protocells.", hue: ["#7b8cff", "#7cffb2"] },
  { href: "/publications", label: "Publications", code: "BSM-04", stain: "Ink on paper", note: "Our work, in print.", hue: ["#ecebe6", "#7b8cff"] },
  { href: "/news", label: "News", code: "BSM-05", stain: "Time-lapse", note: "What is new in the lab.", hue: ["#ffb86b", "#ff4f8b"] },
  { href: "/gallery", label: "Gallery", code: "BSM-06", stain: "Brightfield", note: "Life in the lab, in pictures.", hue: ["#7cffb2", "#ffb86b"] },
  { href: "/research/funding", label: "Funding", code: "BSM-07", stain: "Ledger", note: "The grants that fuel the science.", hue: ["#7b8cff", "#ff4f8b"] },
  { href: "/opportunities", label: "Join us", code: "BSM-08", stain: "Open bench", note: "PhD, postdoc and internship positions.", hue: ["#ff4f8b", "#7cffb2"] },
];

export function specimenFor(pathname: string) {
  if (pathname === "/meet-pi") return specimens[2];
  const exact = specimens.find((s) => s.href === pathname);
  if (exact) return exact;
  return specimens
    .filter((s) => s.href !== "/" && pathname.startsWith(`${s.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0] ?? specimens[0];
}

export const contact = {
  email: "ananyam@srmist.edu.in",
  secondaryEmail: "ananyaq27@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/W1w41B2wLas4V69D7",
  institutionUrl: "https://www.srmist.edu.in/",
  address:
    "Department of Chemistry, SRM Institute of Science and Technology, SRM Nagar, Kattankulathur, Tamil Nadu 603203",
  coords: "12.8231° N · 80.0444° E",
};

export type MicrographVariant = "tissue" | "architecture" | "communication" | "biohybrid" | "field";

/** Which live specimen illustrates each research theme. */
export const schemeVariant: Record<string, MicrographVariant> = {
  "scheme-0": "architecture",
  "scheme-1": "communication",
  "scheme-2": "tissue",
  "scheme-3": "biohybrid",
};
