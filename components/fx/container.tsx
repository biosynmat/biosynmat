import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[110rem] px-5 sm:px-8 lg:px-[6vw]", className)}>{children}</div>;
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  className?: string;
  dark?: boolean;
  action?: ReactNode;
};

export function SectionHeading({ eyebrow, title, accent, description, className, dark, action }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="max-w-3xl">
        <p className={cn("eyebrow", dark ? "text-glow" : "text-teal-700")}>{eyebrow}</p>
        <h2
          className={cn(
            "font-display mt-4 text-4xl leading-[1.05] sm:text-6xl",
            dark ? "text-white" : "text-ink",
          )}
        >
          {title}
          {accent ? (
            <>
              {" "}
              <em className={dark ? "text-gradient" : "text-gradient-dark"}>{accent}</em>
            </>
          ) : null}
        </h2>
        {description ? (
          <p className={cn("mt-5 text-lg leading-relaxed", dark ? "text-slate-300" : "text-slate-600")}>
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
