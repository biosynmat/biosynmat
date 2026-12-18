"use client";

import { Eye } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const VISITOR_SESSION_KEY = "biosynmat-home-visit-counted";

type VisitorCountResponse = {
  total?: number;
};

function formatCount(total: number) {
  return new Intl.NumberFormat("en").format(total);
}

async function requestVisitorCount(shouldIncrement: boolean) {
  const response = await fetch("/api/visitor-count", {
    method: shouldIncrement ? "POST" : "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Unable to load visitor count.");
  }

  const payload = (await response.json()) as VisitorCountResponse;
  return typeof payload.total === "number" ? payload.total : 0;
}

export function HomeVisitorCount() {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const [displayCount, setDisplayCount] = useState(0);
  const displayCountRef = useRef(0);

  useEffect(() => {
    let isMounted = true;

    async function loadVisitorCount() {
      const hasCountedVisit =
        window.sessionStorage.getItem(VISITOR_SESSION_KEY) === "true";
      const total = await requestVisitorCount(!hasCountedVisit);

      if (!hasCountedVisit) {
        window.sessionStorage.setItem(VISITOR_SESSION_KEY, "true");
      }

      if (isMounted) {
        setVisitorCount(total);
      }
    }

    loadVisitorCount().catch(() => {
      if (isMounted) {
        setVisitorCount(null);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (visitorCount === null) {
      return;
    }

    let animationFrame = 0;
    const duration = 900;
    const startTime = performance.now();
    const startValue = displayCountRef.current;
    const difference = visitorCount - startValue;

    function animateCounter(currentTime: number) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      const nextCount = Math.round(startValue + difference * easedProgress);
      displayCountRef.current = nextCount;
      setDisplayCount(nextCount);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animateCounter);
      }
    }

    animationFrame = requestAnimationFrame(animateCounter);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [visitorCount]);

  if (visitorCount === null) {
    return null;
  }

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-1.5 pr-5 text-white backdrop-blur-md">
      <div className="relative flex size-9 items-center justify-center rounded-full bg-teal-400 text-ink">
        <span className="animate-pulse-ring absolute inset-0 rounded-full bg-teal-300" aria-hidden="true" />
        <Eye className="relative size-4" aria-hidden="true" />
      </div>
      <div className="flex items-baseline gap-2">
        <span className="font-sans text-xl font-semibold tabular-nums leading-none">
          {formatCount(displayCount)}
        </span>
        <span className="text-xs font-medium uppercase tracking-[0.16em] text-white/60">
          homepage visitors
        </span>
      </div>
    </div>
  );
}
