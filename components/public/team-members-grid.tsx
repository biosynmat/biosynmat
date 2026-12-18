"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import type { TeamMemberRecord } from "@/lib/admin-types";
import { readTeamMembers } from "@/lib/firebase/public-read";
import { teamMembers } from "@/lib/site-data";
import { LoadingIndicator } from "@/components/ui/loading-indicator";
import { SocialLinks } from "@/components/ui/social-links";
import { queryKeys } from "@/lib/query-keys";

function fallbackMembers(): TeamMemberRecord[] {
  return teamMembers.map((member, index) => ({
    id: `fallback-${index}`,
    name: member.name,
    role: member.role,
    image: member.image,
    linkedin: member.linkedin ?? "",
    researchgate: member.researchgate ?? "",
    orcid: member.orcid ?? "",
    webofscience: member.webofscience ?? "",
    scopus: member.scopus ?? "",
  }));
}

export function TeamMembersGrid() {
  const { data: records = [], isLoading } = useQuery({
    queryKey: queryKeys.teamMembers,
    queryFn: readTeamMembers,
  });

  const isRemovedMember = (member: TeamMemberRecord) => {
    const normalizedName = member.name.trim().toLowerCase();
    return normalizedName === "jeevi" || normalizedName === "maria jeevitha";
  };

  const baseItems: TeamMemberRecord[] = (records.length > 0 ? records : fallbackMembers()).filter(
    (member) => !isRemovedMember(member),
  );
  const items: TeamMemberRecord[] = (() => {
    const arranged = [...baseItems];
    const normalize = (value: string) => value.trim().toLowerCase();
    const hasTokens = (value: string, tokens: string[]) =>
      tokens.every((token) => value.includes(token));

    const aathilaIndex = arranged.findIndex((member) =>
      hasTokens(normalize(member.name), ["aathila"]),
    );
    if (aathilaIndex > 0) {
      const [aathilaMember] = arranged.splice(aathilaIndex, 1);
      arranged.unshift(aathilaMember);
    }

    const imranIndex = arranged.findIndex((member) =>
      hasTokens(normalize(member.name), ["imran", "fareed"]),
    );
    const hennaIndex = arranged.findIndex((member) =>
      hasTokens(normalize(member.name), ["henna"]),
    );

    if (imranIndex === -1 || hennaIndex === -1 || imranIndex < hennaIndex) {
      return arranged;
    }

    const [imranMember] = arranged.splice(imranIndex, 1);
    arranged.splice(hennaIndex, 0, imranMember);
    return arranged;
  })();

  if (isLoading) {
    return <LoadingIndicator label="Loading team members..." />;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((member) => (
        <article
          key={member.id}
          className="group relative isolate aspect-[3/4] overflow-hidden rounded-[2rem] bg-ink shadow-[0_30px_60px_-30px_rgba(6,18,26,0.5)] transition duration-500 hover:-translate-y-1.5"
        >
          {member.image ? (
            <Image
              src={member.image}
              alt={`Portrait of ${member.name}`}
              width={960}
              height={1280}
              className="h-full w-full object-cover object-center grayscale-[35%] transition duration-700 group-hover:scale-[1.06] group-hover:grayscale-0"
            />
          ) : (
            <div className="h-full w-full bg-slate-200" />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-teal-500/0 to-orange-300/0 mix-blend-overlay transition duration-700 group-hover:from-teal-500/30 group-hover:to-orange-300/20" />
          <div className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-glow">{member.role}</p>
            <h3 className="font-display mt-1 text-4xl font-normal text-white">{member.name}</h3>
            <SocialLinks
              name={member.name}
              linkedin={member.linkedin}
              researchgate={member.researchgate}
              orcid={member.orcid}
              webofscience={member.webofscience}
              scopus={member.scopus}
              variant="light"
              className="mt-3 opacity-80 transition group-hover:opacity-100"
            />
          </div>
        </article>
      ))}
    </div>
  );
}
