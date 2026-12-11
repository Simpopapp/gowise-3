import { useEffect, useRef, useState } from 'react';

import { useHydrated, useReducedMotion } from '@/lib/motion';

/**
 * Preloader do arco GRU → BNE (PRD §7.1).
 * Duração total <= 1.2s; revela a Hero com clip-path curtain.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    if (!hydrated || done.current) return;
    done.current = true;

    if (reduced) {
      setProgress(100);
      setLeaving(true);
      const t = window.setTimeout(() => {
        setGone(true);
        onDone();
      }, 180);
      return () => window.clearTimeout(t);
    }

    const start = performance.now();
    const DURATION = 1000;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setProgress(Math.round(t * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        window.setTimeout(() => {
          setGone(true);
          onDone();
        }, 260);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hydrated, reduced, onDone]);

  if (!hydrated || gone) return null;

  const dash = 620;
  const offset = dash - (dash * progress) / 100;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[100] grid place-items-center bg-abyss transition-[clip-path] duration-[260ms]"
      style={{
        clipPath: leaving ? 'inset(0 0 100% 0)' : 'inset(0 0 0 0)',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div className="w-[min(88vw,560px)]">
        <svg viewBox="0 0 640 120" className="w-full" fill="none">
          <path
            d="M12 104 C 180 8, 460 8, 628 96"
            stroke="var(--color-hairline-dark)"
            strokeWidth="1.5"
          />
          <path
            d="M12 104 C 180 8, 460 8, 628 96"
            stroke="var(--color-amber)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray={dash}
            strokeDashoffset={offset}
          />
          <circle cx="12" cy="104" r="4" fill="var(--color-pacific)" />
          <circle cx="628" cy="96" r="4" fill="var(--color-amber)" />
          <text
            x="12"
            y="119"
            fill="var(--color-muted-dark)"
            className="font-mono"
            fontSize="11"
            letterSpacing="1.2"
          >
            23.5505° S (BR)
          </text>
          <text
            x="628"
            y="119"
            textAnchor="end"
            fill="var(--color-muted-dark)"
            className="font-mono"
            fontSize="11"
            letterSpacing="1.2"
          >
            27.4705° S (BNE)
          </text>
        </svg>

        <div className="mt-6 flex items-end justify-between">
          <span className="mono-label text-muted-dark">PLANO DE VOO EM PREPARAÇÃO</span>
          <span className="data-mono text-3xl font-bold text-on-dark">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>

        <div className="mt-2 h-px w-full bg-hairline-dark">
          <div
            className="h-full bg-amber transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
