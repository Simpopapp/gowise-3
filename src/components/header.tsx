import { useEffect, useRef, useState } from 'react';

import { Brand } from './brand';
import { useClock, BRISBANE_TZ } from '@/lib/clocks';
import { useReducedMotion } from '@/lib/motion';

const ANCHORS = [
  { href: '#cidades', label: 'Cidades' },
  { href: '#cursos', label: 'Cursos' },
  { href: '#sobre', label: 'Sobre' },
];

/** Header pill sticky com relógio real de Brisbane (PRD §7.2). */
export function Header() {
  const clock = useClock(BRISBANE_TZ);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  const ctaRef = useRef<HTMLAnchorElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > last.current + 4) setHidden(true);
      else if (y < last.current - 6 || y < 140) setHidden(false);
      last.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      aria-hidden={hidden}
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
      style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
    >
      <div className="mx-auto mt-3 flex w-[min(94vw,1120px)] items-center gap-3 rounded-full border border-hairline-dark glass-dark px-4 py-2.5 backdrop-blur-md">
        <a href="#top" className="shrink-0">
          <Brand />
        </a>

        <div className="mx-auto hidden items-center gap-2 md:flex">
          <span className="size-1.5 rounded-full bg-eucalyptus animate-pulse-dot" />
          <span className="mono-label text-muted-dark">
            BRISBANE NOW: {clock ? `${clock} AEST` : '--:--'}
          </span>
        </div>

        <nav className="ml-auto flex items-center gap-1 md:ml-0">
          {ANCHORS.map((a) => (
            <a
              key={a.href}
              href={a.href}
              className="hidden rounded-full px-3 py-1.5 text-xs font-semibold text-muted-dark transition-colors hover:text-on-dark sm:inline-block"
            >
              {a.label}
            </a>
          ))}
          <a
            ref={ctaRef}
            href="#flight-plan"
            onPointerMove={(e) => {
              if (reduced || !ctaRef.current) return;
              const r = ctaRef.current.getBoundingClientRect();
              const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
              const dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
              ctaRef.current.style.transform = `translate(${dx}px, ${dy}px)`;
            }}
            onPointerLeave={() => {
              if (ctaRef.current) ctaRef.current.style.transform = 'translate(0px, 0px)';
            }}
            className="relative ml-1 inline-flex items-center gap-2 rounded-full bg-amber px-4 py-2 text-xs font-bold text-abyss transition-shadow hover:glow-amber"
          >
            <span className="size-1.5 rounded-full bg-eucalyptus animate-pulse-dot" />
            Iniciar Plano no Chat ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
