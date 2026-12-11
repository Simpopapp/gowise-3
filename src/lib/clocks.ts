import { useEffect, useState } from 'react';

// Relógios reais (PRD D-17). Renderizados só no cliente para não divergir na hidratação.

export function formatClock(timeZone: string, date: Date): string {
  return new Intl.DateTimeFormat('en-AU', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

/** Devolve `''` até a hidratação; depois a hora local da timeZone a cada segundo. */
export function useClock(timeZone: string): string {
  const [value, setValue] = useState('');
  useEffect(() => {
    const tick = () => setValue(formatClock(timeZone, new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);
  return value;
}

export const BRISBANE_TZ = 'Australia/Brisbane';
export const SAO_PAULO_TZ = 'America/Sao_Paulo';
