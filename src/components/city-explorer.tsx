import { useState } from 'react';

import { AustraliaMap } from './australia-map';
import { CITIES, CITY_BY_ID } from '@/lib/flight-plan/cities';
import type { AusCity } from '@/lib/flight-plan/types';
import { useFlightPlan } from '@/lib/flight-plan/store';

/* Explorador interativo da Austrália (PRD §7.5). */

const TRAILS = [
  { key: 'elicos', label: 'Inglês (ELICOS)' },
  { key: 'vet', label: 'Colleges (VET)' },
  { key: 'higherEd', label: 'Universidades' },
] as const;

type TrailKey = (typeof TRAILS)[number]['key'];

export function CityExplorer() {
  const { preselectCity } = useFlightPlan();
  const [active, setActive] = useState<AusCity>('brisbane');
  const [trail, setTrail] = useState<TrailKey>('elicos');

  const city = active === 'indeciso' ? null : CITY_BY_ID[active];

  const choose = (id: AusCity) => {
    setActive(id);
    setTrail('elicos');
  };

  const preselect = () => {
    if (!city) return;
    preselectCity(city.id);
    document.getElementById('flight-plan')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="cidades" className="relative border-t border-hairline-dark bg-abyss py-20 sm:py-28">
      <div className="mx-auto w-[min(94vw,1180px)]">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mono-label text-amber">Onde você vai aterrissar</p>
            <h2 className="mt-3 max-w-[20ch] font-display text-4xl leading-[1.02] text-on-dark sm:text-5xl">
              Quatro cidades, quatro <em className="text-amber">decisões</em> diferentes
            </h2>
            <p className="mono-label mt-3 max-w-md text-muted-dark">
              Clique num nó do mapa — o painel tático muda com a cidade.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,60fr)_minmax(0,40fr)]">
          <div className="rounded-xl border border-hairline-dark glass-dark p-4">
            <AustraliaMap active={active} onSelect={choose} />
          </div>

          <div className="flex flex-col justify-between">
            {city ? (
              <>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-3xl text-on-dark">{city.name}</h3>
                  <span className="mono-label text-amber">{city.cost}</span>
                </div>
                <p className="mono-label mt-1 text-pacific">{city.headline}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-dark">{city.vibe}</p>
                <p className="mt-3 text-sm leading-relaxed text-on-dark/80">{city.detail}</p>

                <div id="cursos" className="mt-6 flex flex-wrap gap-1.5">
                  {TRAILS.map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setTrail(t.key)}
                      aria-pressed={trail === t.key}
                      className={`mono-label rounded-full border px-3.5 py-2 transition-colors ${
                        trail === t.key
                          ? 'border-amber bg-amber/15 text-amber'
                          : 'border-hairline-dark text-muted-dark hover:border-amber/50 hover:text-on-dark'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <p className="mt-3 rounded-lg border border-hairline-dark bg-slate-teal/40 p-3.5 text-sm leading-relaxed text-on-dark/85">
                  {city[trail]}
                </p>

                <button
                  type="button"
                  onClick={preselect}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-amber px-5 py-3.5 text-sm font-bold text-abyss transition-shadow hover:glow-amber"
                >
                  Pré-selecionar {city.name} no meu Plano →
                </button>
              </>
            ) : (
              <p className="text-sm text-muted-dark">Escolha uma cidade no mapa.</p>
            )}

            <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
              {CITIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => choose(c.id)}
                  className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                    active === c.id
                      ? 'border-amber bg-amber/10'
                      : 'border-hairline-dark hover:border-amber/50'
                  }`}
                >
                  <span className="block text-sm font-semibold text-on-dark">{c.name}</span>
                  <span className="mono-label text-muted-dark">
                    {c.iata} · {c.cost}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
