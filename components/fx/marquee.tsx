import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
  duration?: number;
};

export function Marquee({ items, className, duration = 45 }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div
      className={cn(
        "relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className,
      )}
    >
      <div
        className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap"
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {row.map((item, index) => (
          <span key={`${item}-${index}`} aria-hidden={index >= items.length} className="inline-flex items-center gap-10">
            <span>{item}</span>
            <span className="inline-block h-2 w-2 rounded-full bg-current opacity-40" />
          </span>
        ))}
      </div>
    </div>
  );
}
