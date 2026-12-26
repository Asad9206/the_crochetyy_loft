import React, { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { useInView } from '../hooks/useInView';

function AnimatedCounter({
  target,
  suffix,
  start,
}: {
  target: number;
  suffix: string;
  start: boolean;
}) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!start) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }
    const duration = 1200;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    setValue(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target]);

  return (
    <span>
      {value}
      {suffix}
    </span>
  );
}

export const AchievementSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.25 });

  return (
    <section ref={ref} aria-label="Brand achievements" className="py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-ivory border border-dashed border-lavender/40 px-6 py-9 sm:px-10 sm:py-12 shadow-[0_14px_40px_-24px_rgba(64,52,71,0.18)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 divide-y-0 lg:divide-x lg:divide-dashed lg:divide-lavender/30">
            {siteConfig.achievements.map((item, idx) => (
              <div
                key={item.label}
                className={`text-center px-3 transition-all duration-700 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                <p className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-violet leading-none">
                  {item.isNumeric ? (
                    <AnimatedCounter
                      target={item.value}
                      suffix={item.suffix}
                      start={inView}
                    />
                  ) : (
                    <span className="text-[2rem] sm:text-[2.45rem] tracking-wide">
                      {item.display}
                    </span>
                  )}
                </p>
                <div className="mx-auto my-3 h-px w-10 bg-sage" aria-hidden="true" />
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-plum-soft leading-snug">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
