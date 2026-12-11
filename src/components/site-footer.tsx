import { Brand } from './brand';
import { useClock, BRISBANE_TZ, SAO_PAULO_TZ } from '@/lib/clocks';

/* Footer monumental (PRD §7.9) — contatos corrigidos (D-11, §2.6). */

const SOCIALS = [
  { label: '@gowise.education', url: 'https://www.instagram.com/gowise.education' },
  { label: '@ze_na_australia', url: 'https://www.instagram.com/ze_na_australia' },
  { label: '@deoteras', url: 'https://www.instagram.com/deoteras' },
];

export function SiteFooter() {
  const bne = useClock(BRISBANE_TZ);
  const gru = useClock(SAO_PAULO_TZ);

  return (
    <footer className="relative overflow-hidden border-t border-hairline-dark bg-abyss pt-16">
      <div className="mx-auto w-[min(94vw,1180px)]">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)]">
          <div>
            <Brand />
            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-muted-dark">
              Planejamento de intercâmbio na Austrália desde 2016: curso certo, custos reais e
              suporte de verdade na chegada.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-label rounded-full border border-hairline-dark px-3.5 py-2 text-muted-dark transition-colors hover:border-amber/60 hover:text-on-dark"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="rounded-lg border border-hairline-dark glass-dark p-4">
              <div className="mono-label text-amber">Falar com o Zé</div>
              <a
                href="https://wa.me/61423944396"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 block text-lg font-bold text-on-dark transition-colors hover:text-amber"
              >
                +61 423 944 396
              </a>
              <a
                href="mailto:info@gowiseeducation.com"
                className="data-mono mt-1 block text-sm text-muted-dark transition-colors hover:text-amber"
              >
                info@gowiseeducation.com
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-hairline-dark p-3.5">
                <div className="mono-label text-muted-dark">Brisbane (HQ)</div>
                <div className="data-mono mt-1 text-xl text-on-dark">{bne || '--:--'}</div>
              </div>
              <div className="rounded-lg border border-hairline-dark p-3.5">
                <div className="mono-label text-muted-dark">São Paulo</div>
                <div className="data-mono mt-1 text-xl text-on-dark">{gru || '--:--'}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 select-none overflow-hidden">
          <div className="group flex items-end justify-between leading-[0.78]">
            <span className="font-display text-[clamp(3.5rem,17vw,15rem)] text-on-dark/90">
              GO
            </span>
            <svg
              viewBox="0 0 60 40"
              aria-hidden
              className="mb-[2vh] h-[clamp(2rem,7vw,6rem)] w-auto shrink-0 opacity-70 transition-opacity group-hover:opacity-100"
              fill="none"
            >
              <path
                d="M4 36 L30 4 L56 36"
                stroke="var(--color-amber)"
                strokeWidth="7"
                strokeLinecap="square"
              />
            </svg>
            <span className="font-display text-[clamp(3.5rem,17vw,15rem)] text-amber">
              WISE.
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-hairline-dark py-6">
          <span className="mono-label text-muted-dark">
            Estimativas do site são educativas e não configuram oferta.
          </span>
          <span className="mono-label text-muted-dark">
            Brisbane · QLD · Austrália
          </span>
        </div>
      </div>
    </footer>
  );
}
