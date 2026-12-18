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
    <div className="flex flex-col gap-3">
      <p className="hud flex items-center gap-2 text-white/55">
        <Eye className="h-3.5 w-3.5 text-gfp" aria-hidden="true" />
        Observers so far
      </p>
      <p className="font-mono text-6xl tabular-nums tracking-[-0.04em] text-bone sm:text-7xl">{formatCount(displayCount)}</p>
      <p className="max-w-[16rem] text-sm leading-relaxed text-white/55">People who have looked down this microscope, counting you.</p>
    </div>
  );
}
