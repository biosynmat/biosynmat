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

  const stains = ["#7cffb2", "#ff4f8b", "#7b8cff", "#ffb86b"];

  return (
    <div className="grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((member, index) => {
        const stain = stains[index % stains.length];
        return (
          <article key={member.id} className="group relative">
            <div className="relative aspect-square">
              <div className="absolute inset-0 overflow-hidden rounded-full bg-void ring-1 ring-white/15">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    width={640}
                    height={640}
                    className="h-full w-full object-cover object-top grayscale transition duration-[1.2s] group-hover:scale-105 group-hover:grayscale-0"
                  />
                ) : (
                  <div className="h-full w-full bg-void-3" />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 mix-blend-multiply transition duration-[1.2s] group-hover:opacity-0"
                  style={{ background: stain }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{ boxShadow: `inset 0 0 60px 10px #050607, inset 0 0 0 2px ${stain}88` }}
                />
              </div>
              <svg viewBox="0 0 200 200" aria-hidden="true" className="spin-slow pointer-events-none absolute -inset-[5%] h-[110%] w-[110%] transition duration-700 group-hover:opacity-100 sm:opacity-60">
                {Array.from({ length: 60 }, (_, i) => {
                  const a = (i / 60) * Math.PI * 2;
                  return <circle key={i} cx={100 + Math.cos(a) * 97} cy={100 + Math.sin(a) * 97} r={i % 5 === 0 ? 1.6 : 0.9} fill={stain} />;
                })}
              </svg>
            </div>
            <p className="hud mt-10 flex items-center gap-2 text-white/55">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: stain, boxShadow: `0 0 8px ${stain}` }} />
              Cell {String(index + 1).padStart(2, "0")} · {member.role}
            </p>
            <h3 className="display mt-3 text-5xl text-bone">{member.name}</h3>
            <SocialLinks
              name={member.name}
              linkedin={member.linkedin}
              researchgate={member.researchgate}
              orcid={member.orcid}
              webofscience={member.webofscience}
              scopus={member.scopus}
              variant="light"
              className="mt-5"
            />
          </article>
        );
      })}
    </div>
  );
}
