import { CountUp } from "@/components/fx/count-up";

type Stat = { value: number; suffix?: string; label: string; plain?: boolean };

/** Stats as satellites orbiting the lab, like cargo circling inside a protocell. */
export function OrbitStats({ stats }: { stats: Stat[] }) {
  const angles = [-35, 55, 145, 235];
  const radii = [38, 31, 38, 31];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[760px]">
      {/* rings */}
      {[76, 62, 48, 38].map((size, i) => (
        <div
          key={size}
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border ${i % 2 === 0 ? "border-dashed border-teal-300/25" : "border-white/10"}`}
          style={{ width: `${size}%`, height: `${size}%` }}
        />
      ))}
      <div className="absolute left-1/2 top-1/2 h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-teal-300 via-teal-500 to-cyan-700 shadow-[0_0_120px_rgba(45,212,191,0.55)]">
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-ink">
          <span className="font-display text-[clamp(1.4rem,3.4vw,2.6rem)] italic leading-none">BioSynMat</span>
          <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.25em] opacity-70">by the numbers</span>
        </div>
        <span className="animate-pulse-ring absolute inset-0 rounded-full border border-teal-300" />
      </div>

      {/* orbiting satellites */}
      <div className="orbit-spin absolute inset-0">
        {stats.map((stat, i) => {
          const a = ((angles[i] ?? 0) * Math.PI) / 180;
          const r = radii[i] ?? 40;
          return (
            <div
              key={stat.label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${50 + Math.cos(a) * r}%`, top: `${50 + Math.sin(a) * r}%` }}
            >
              <div className="orbit-counter flex aspect-square w-[clamp(7rem,19vw,10.5rem)] flex-col items-center justify-center rounded-full border border-white/15 bg-ink-2/90 p-3 text-center shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur">
                <span className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-none">
                  {stat.plain ? (
                    <span className="text-gradient">{stat.value}</span>
                  ) : (
                    <CountUp to={stat.value} suffix={stat.suffix} className="text-gradient" />
                  )}
                </span>
                <span className="mt-1.5 max-w-[8rem] text-[0.55rem] font-semibold uppercase leading-tight tracking-[0.14em] text-slate-400 sm:text-[0.62rem]">
                  {stat.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
