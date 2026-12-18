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
    <div className="grid justify-items-center gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((member, index) => (
        <article
          key={member.id}
          className="team-orb group relative flex w-full max-w-[20rem] flex-col items-center text-center"
          style={{ animationDelay: `${-index * 1.3}s` }}
        >
          <div className="relative aspect-square w-full">
            {/* membrane of beads */}
            <svg viewBox="0 0 200 200" aria-hidden="true" className="team-orb-ring absolute -inset-[7%] h-[114%] w-[114%]">
              {Array.from({ length: 48 }, (_, i) => {
                const a = (i / 48) * Math.PI * 2;
                return (
                  <circle
                    key={i}
                    cx={100 + Math.cos(a) * 94}
                    cy={100 + Math.sin(a) * 94}
                    r={i % 6 === 0 ? 2.6 : 1.8}
                    fill={i % 6 === 0 ? "#fb923c" : "#14b8a6"}
                    opacity={0.75}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 overflow-hidden rounded-full bg-ink shadow-[0_40px_80px_-30px_rgba(6,18,26,0.55)] ring-4 ring-white transition duration-700 group-hover:shadow-[0_40px_100px_-20px_rgba(20,184,166,0.6)]">
              {member.image ? (
                <Image
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  width={640}
                  height={640}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="h-full w-full bg-slate-200" />
              )}
              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-teal-500/0 to-orange-300/0 mix-blend-overlay transition duration-700 group-hover:from-teal-500/35 group-hover:to-orange-300/25" />
            </div>
          </div>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">{member.role}</p>
          <h3 className="font-display mt-1 text-4xl font-normal text-ink">{member.name}</h3>
          <SocialLinks
            name={member.name}
            linkedin={member.linkedin}
            researchgate={member.researchgate}
            orcid={member.orcid}
            webofscience={member.webofscience}
            scopus={member.scopus}
            className="mt-4 justify-center"
          />
        </article>
      ))}
    </div>
  );
}
