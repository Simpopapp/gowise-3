import { useEffect, useRef } from 'react';

import { createOceanShader, type OceanShader } from './hero-shader';
import { useClock, BRISBANE_TZ } from '@/lib/clocks';
import { useHydrated, useReducedMotion } from '@/lib/motion';

/** Hero "Pacific Horizon" (PRD §7.3). H1 e subtítulo saem no SSR; o shader entra depois. */
export function Hero() {
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  const clock = useClock(BRISBANE_TZ);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shaderRef = useRef<OceanShader | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const shader = createOceanShader(canvas, { reduced });
    shaderRef.current = shader;

    const onMove = (e: PointerEvent) => {
      shader.setMouse(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
    };
    const onScroll = () => {
      const h = window.innerHeight || 1;
      shader.setProgress(Math.min(1, window.scrollY / h));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      shader.destroy();
      shaderRef.current = null;
    };
  }, [hydrated, reduced]);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-abyss pb-12 pt-24 sm:pb-14"
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(120% 90% at 78% 8%, oklch(0.2468 0.0327 227.06) 0%, oklch(0.1779 0.0204 226.1) 62%)',
        }}
      />
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] opacity-[0.55]"
        style={{
          backgroundImage:
            'linear-gradient(to top, oklch(0.1779 0.0204 226.1) 4%, transparent 78%), radial-gradient(60% 100% at 20% 100%, oklch(0.7542 0.1652 62.85 / 0.20), transparent 70%)',
          maskImage: 'radial-gradient(120% 100% at 50% 100%, black 40%, transparent 92%)',
          WebkitMaskImage: 'radial-gradient(120% 100% at 50% 100%, black 40%, transparent 92%)',
        }}
      />
      <div aria-hidden className="grain-overlay pointer-events-none absolute inset-0 opacity-40" />

      {/* Scrim: garante nitidez da tipografia sobre as isotérmicas do shader. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-[78%]"
        style={{
          backgroundImage:
            'radial-gradient(90% 70% at 22% 62%, oklch(0.1779 0.0204 226.1 / 0.92) 0%, oklch(0.1779 0.0204 226.1 / 0.55) 55%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto grid w-[min(94vw,1180px)] gap-10 lg:grid-cols-[minmax(0,62fr)_minmax(0,38fr)] lg:items-end">
        <div>
          <p className="mono-label text-amber">Brisbane · QLD · desde 2016</p>
          <h1
            className="mt-4 max-w-[24ch] font-display leading-[0.94] text-on-dark"
            style={{ fontSize: 'clamp(2.5rem, 5.1vw, 4.6rem)' }}
          >
            Estude na Austrália com um plano <em className="text-amber">inteligente</em>, não no
            improviso.
          </h1>

          <p className="mt-5 max-w-[52ch] text-[1.05rem] leading-[1.65] text-muted-dark">
            Desde 2016 ajudando brasileiros a escolher o curso certo, planejar custos e
            a chegada em Sydney, Melbourne, Brisbane, Gold Coast e Perth, com suporte direto de Brisbane.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#flight-plan"
              className="group inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3.5 text-sm font-bold text-abyss transition-shadow hover:glow-amber"
            >
              Montar meu Plano no Chat
              <span className="mono-label opacity-75">(2 min)</span>
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
            <a
              href="#cidades"
              className="inline-flex items-center gap-2 rounded-full border border-hairline-dark px-6 py-3.5 text-sm font-semibold text-on-dark transition-colors hover:border-amber/60"
            >
              Explorar Cidades
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline-dark pt-4">
            {['+1.000 histórias no exterior', 'Desde 2016', 'Suporte direto de Brisbane'].map(
              (item, i) => (
                <span key={item} className="flex items-center gap-5">
                  {i > 0 ? <span aria-hidden className="h-3 w-px bg-hairline-dark" /> : null}
                  <span className="mono-label text-muted-dark">{item}</span>
                </span>
              ),
            )}
          </div>
        </div>

        {/* Flight strip: ocupa a coluna direita com dados vivos, não com vazio. */}
        <aside className="glass-dark hidden rounded-xl border border-hairline-dark p-5 lg:block">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="mono-label text-amber">Hoje em Brisbane</div>
              <div className="data-mono mt-1 text-4xl font-bold text-on-dark">
                {clock || '--:--'}
              </div>
              <div className="mono-label mt-0.5 text-muted-dark">AEST · UTC+10</div>
            </div>
            <svg viewBox="0 0 44 30" className="h-8 w-11 shrink-0" fill="none" aria-hidden>
              <path
                d="M3 26 L22 4 L41 26"
                stroke="var(--color-amber)"
                strokeWidth="4"
                strokeLinecap="square"
              />
            </svg>
          </div>

          <div className="mt-4 border-t border-hairline-dark pt-3">
            <div className="flex items-center justify-between">
              <span className="data-mono text-lg text-on-dark">GRU</span>
              <span className="mono-label text-pacific">~13.980 km</span>
              <span className="data-mono text-lg text-amber">BNE</span>
            </div>
            <svg viewBox="0 0 300 44" className="mt-1 w-full" fill="none" aria-hidden>
              <path
                d="M6 38 C 90 4, 210 4, 294 34"
                stroke="var(--color-hairline-dark)"
                strokeWidth="1.5"
              />
              <path
                d="M6 38 C 90 4, 210 4, 294 34"
                stroke="var(--color-pacific)"
                strokeWidth="1.8"
                strokeDasharray="7 8"
              />
              <circle cx="6" cy="38" r="3.5" fill="var(--color-pacific)" />
              <circle cx="294" cy="34" r="3.5" fill="var(--color-amber)" />
            </svg>
            <div className="mono-label mt-1 text-muted-dark">
              +13h em relação a Brasília
            </div>
          </div>

          <div className="mt-4 border-t border-hairline-dark pt-3">
            <div className="mono-label text-muted-dark">Próximas janelas de embarque</div>
            <ul className="mt-2 space-y-1.5">
              {[
                { t: '3 a 6 meses', n: 'janela apertada', tone: 'text-amber' },
                { t: '6 a 12 meses', n: 'janela ideal', tone: 'text-eucalyptus-glow' },
                { t: '2027 ou mais', n: 'reserva financeira', tone: 'text-pacific' },
              ].map((w) => (
                <li key={w.t} className="flex items-baseline justify-between gap-2">
                  <span className="text-[0.8rem] font-semibold text-on-dark">{w.t}</span>
                  <span className={`mono-label ${w.tone}`}>{w.n}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#flight-plan"
            className="mono-label mt-4 block rounded-full border border-amber/45 px-4 py-2.5 text-center text-amber transition-colors hover:bg-amber/10"
          >
            7 perguntas · 2 minutos
          </a>
        </aside>
      </div>

      <div className="mono-label absolute bottom-5 left-1/2 -translate-x-1/2 text-muted-dark">
        <span className="animate-drift">↓</span> role para montar seu plano
      </div>
    </section>
  );
}
