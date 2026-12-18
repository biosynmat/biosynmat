export type FundingItem = {
  title: string;
  amount: string;
  duration: string;
  details: string;
};

export const fundingItems: readonly FundingItem[] = [
  {
    title: "SRMIST-SERI Grant (2026-2028)",
    amount: "₹ 3,75,000",
    duration: "2 years",
    details:
      "Research Title - Plasmonic Protocells: Bio-Nano Hybrid Platforms for Artificial Photosynthesis",
  },
  {
    title: "INSPIRE Faculty Fellowship Scheme (2025-2030)",
    amount: "\u20B9 35,00,000 research grant",
    duration: "5 years",
    details:
      "Research Title - Programmable compartmentalization for cell free synthetic biology and biocomputing",
  },
  {
    title:
      "Marie Sklodowska Curie (MSC)-Individual Fellowship granted by MSCA European Commission (2021-2023)",
    amount: "\u00A3 2,24,933.76 research grant",
    duration: "2 years",
    details:
      "Research title - Programmed Protocells",
  },
  {
    title:
      "Gandhian Young Technological Innovation Award (GYTI) funded by Biotechnology Industry Research Assistance Council (BIRAC) - Society for Research and Initiatives for Sustainable Technologies and Institutions (SRISTI) (2019)",
    amount: "\u20B9 15,00,000 research grant",
    duration: "2 years",
    details:
      "Research Title - Actin Mimetic ATP Driven Controlled Supramolecular Polymerization",
  },
];
