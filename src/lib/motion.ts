import { useEffect, useState } from 'react';

// Gramática de movimento (PRD §5.3). Curva mestra e molas usadas em todo o site.

export const EASE_MASTER = 'cubic-bezier(0.22, 1, 0.36, 1)';

export const SPRING_CARD = { type: 'spring', stiffness: 380, damping: 32 } as const;

/** `false` no servidor e na primeira pintura; `true` depois da hidratação. */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated;
}

/** Sempre `false` no servidor; nunca dispara animação de loop em reduced motion. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/** `true` apenas em telas >= 1024px, onde pinning e split-stage valem. */
export function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    setIsDesktop(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return isDesktop;
}
