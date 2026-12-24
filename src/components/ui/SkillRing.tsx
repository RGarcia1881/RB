import { useEffect, useState } from "react";
import { useInView } from "../../hooks/useInView";

interface SkillRingProps {
  percent: number;
  label: string;
  delayMs?: number;
}

export function SkillRing({ percent, label, delayMs = 0 }: SkillRingProps) {
  const { ref, isInView } = useInView<HTMLDivElement>({
    threshold: 0.35,
    once: true,
  });
  const [displayPercent, setDisplayPercent] = useState(0);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = isInView
    ? circumference * (1 - percent / 100)
    : circumference;

  useEffect(() => {
    if (!isInView) return;

    let frameId = 0;
    const duration = 1100;
    const startTimeout = window.setTimeout(() => {
      const startTime = performance.now();

      const animate = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayPercent(Math.round(eased * percent));

        if (progress < 1) {
          frameId = requestAnimationFrame(animate);
        }
      };

      frameId = requestAnimationFrame(animate);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimeout);
      cancelAnimationFrame(frameId);
    };
  }, [isInView, percent, delayMs]);

  return (
    <div
      ref={ref}
      className="group flex flex-col items-center p-3 rounded-xl transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
        <svg
          className="w-full h-full -rotate-90"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <circle
            cx="50"
            cy="50"
            r={radius}
            strokeWidth="7"
            fill="none"
            className="stroke-ring-track"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="stroke-primary transition-[stroke-dashoffset,stroke] duration-1000 ease-out group-hover:stroke-accent"
            style={{
              transitionDelay: `${delayMs}ms`,
            }}
          />
        </svg>
        <span className="absolute text-sm sm:text-base font-roboto font-semibold text-primary tabular-nums">
          {displayPercent}%
        </span>
      </div>
      <p className="mt-2.5 text-xs sm:text-sm font-abel tracking-wider uppercase text-secondary group-hover:text-primary transition-colors text-center">
        {label}
      </p>
    </div>
  );
}
