import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useIsDesktop, useReducedMotion } from '@/lib/motion';

/* Autoridade humana: Thiago Deoti (visão) e o Zé (solo australiano) — PRD §7.4, D-11. */

const SEALS = [
  'Inglês (ELICOS)',
  'Cursos Técnicos (VET/Colleges)',
  'Universidades',
  'Orientação de Visto & Acomodação',
];

function PortraitSlot({ monogram, caption }: { monogram: string; caption: string }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-hairline-light bg-paper">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(120% 90% at 30% 10%, oklch(0.7542 0.1652 62.85 / 0.22), transparent 62%), radial-gradient(90% 80% at 80% 90%, oklch(0.4744 0.0847 167.15 / 0.16), transparent 70%)',
        }}
      />
      <div className="grain-overlay absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display text-8xl text-on-light/25">{monogram}</span>
      </div>
      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
        <span className="mono-label text-muted-light">{caption}</span>
        <span className="mono-label shrink-0 text-amber">slot foto real</span>
      </div>
    </div>
  );
}

export function Manifesto() {
  const isDesktop = useIsDesktop();
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isDesktop || reduced) return;
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-manifesto="rise"]',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 60%', scrub: false },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [isDesktop, reduced]);

  return (
    <section
      id="sobre"
      ref={rootRef}
      className="section-light relative bg-sand py-20 sm:py-28"
    >
      <div className="mx-auto w-[min(94vw,1180px)]">
        <p className="mono-label text-muted-light">Quem está por trás do plano</p>
        <h2
          data-manifesto="rise"
          className="mt-3 max-w-[22ch] font-display text-4xl leading-[1.02] text-on-light sm:text-6xl"
        >
          Uma agência com <em className="text-amber">rosto</em>, não um formulário.
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          {/* Bloco A — Thiago Deoti */}
          <div data-manifesto="rise">
            <div className="grid gap-6 sm:grid-cols-[minmax(0,44%)_minmax(0,1fr)] sm:items-start">
              <PortraitSlot monogram="TD" caption="Thiago Deoti · fundador" />
              <div>
                <blockquote className="font-display text-2xl leading-[1.28] text-on-light">
                  “Saí do Brasil aos 23 anos com uma mala e 6 meses de inglês. Construí empresa
                  na Austrália e no Canadá. Hoje aplico 13 anos de estrada para que você não
                  cometa os erros que custam caro.”
                </blockquote>
                <p className="mt-4 text-sm leading-relaxed text-muted-light">
                  Fundador da GoWise Education, mais de 13 anos de vivência internacional entre
                  Austrália e Canadá, e mais de 1.000 estudantes enviados para mais de 25 países
                  desde 2016.
                </p>
              </div>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {SEALS.map((s) => (
                <li
                  key={s}
                  className="mono-label rounded-full border border-hairline-light bg-paper px-3.5 py-2 text-muted-light"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Bloco B — Zé na Austrália */}
          <div data-manifesto="rise" className="lg:pl-8">
            <div className="relative mx-auto aspect-[9/16] max-w-[300px] overflow-hidden rounded-xl border border-hairline-light bg-on-light">
              <div
                aria-hidden
                className="absolute inset-0 animate-drift"
                style={{
                  backgroundImage:
                    'linear-gradient(160deg, oklch(0.6743 0.1201 216.54 / 0.5), oklch(0.7542 0.1652 62.85 / 0.42) 60%, oklch(0.4744 0.0847 167.15 / 0.5))',
                }}
              />
              <div className="grain-overlay absolute inset-0 opacity-70" aria-hidden />
              <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                <span className="mono-label rounded-full bg-abyss/60 px-2.5 py-1 text-on-dark">
                  vídeo real do Zé
                </span>
                <span className="mono-label rounded-full bg-abyss/60 px-2.5 py-1 text-amber">
                  9:16
                </span>
              </div>
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                <span className="mono-label text-on-dark">Brisbane · QLD</span>
                <button
                  type="button"
                  aria-label="Ativar som do recado do Zé"
                  className="mono-label rounded-full border border-hairline-dark bg-abyss/60 px-3 py-1.5 text-on-dark transition-colors hover:border-amber"
                >
                  🔊 recado 15s
                </button>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-muted-light">
              O Zé é o rosto do suporte em solo australiano: aterrisagem, acomodação, documentos
              e adaptação. Foco total na Austrália — com consultoria sob medida também para
              Canadá, Nova Zelândia e EUA.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
