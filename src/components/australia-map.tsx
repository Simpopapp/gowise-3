import { motion } from 'motion/react';

import { CITIES, CITY_BY_ID } from '@/lib/flight-plan/cities';
import { AUSTRALIA_PATHS } from '@/lib/flight-plan/australia-shape';
import { FLIGHT_INFO, groupThousands } from '@/lib/flight-plan/engine';
import type { AusCity } from '@/lib/flight-plan/types';

/*
 * Mapa da Austrália (PRD D-05). A silhueta vem de AUSTRALIA_PATHS, projetada de
 * Natural Earth 110m (domínio público) em Mercator — não é shape desenhado à mão.
 * Nós acessíveis como <g role="button"> (decisão registrada no prd-project1-s4).
 */

const ARC = 'M-40 640 C200 420 560 300 903 428';

/** deslocamento de label por cidade, para as legendas não colidirem */
const LABEL: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
  brisbane: { dx: 18, dy: -12, anchor: 'start' },
  'gold-coast': { dx: 18, dy: 18, anchor: 'start' },
  sydney: { dx: 18, dy: 6, anchor: 'start' },
  melbourne: { dx: -18, dy: 6, anchor: 'end' },
  perth: { dx: 20, dy: 6, anchor: 'start' },
};

/**
 * As cidades são costeiras: as coordenadas reais caem em cima da linha da
 * costa. Este inset empurra o nó para dentro da terra, sem alterar as coordenadas
 * geográficas de cities.ts.
 */
const NODE_INSET: Record<string, { dx: number; dy: number }> = {
  brisbane: { dx: -17, dy: 3 },
  'gold-coast': { dx: -17, dy: 3 },
  sydney: { dx: -17, dy: 0 },
  melbourne: { dx: -2, dy: -17 },
  perth: { dx: 17, dy: 0 },
};

export function AustraliaMap({
  active,
  onSelect,
}: {
  active: AusCity;
  onSelect: (city: AusCity) => void;
}) {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 1000 900"
        role="img"
        aria-label="Mapa da Austrália com Sydney, Melbourne, Brisbane, Gold Coast e Perth"
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="oz-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--color-slate-teal)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--color-abyss)" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="oz-shade" x1="0.15" y1="0.05" x2="0.9" y2="0.95">
            <stop offset="0%" stopColor="var(--color-pacific)" stopOpacity="0.14" />
            <stop offset="45%" stopColor="var(--color-pacific)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="var(--color-abyss)" stopOpacity="0.4" />
          </linearGradient>
          <clipPath id="oz-clip">
            {AUSTRALIA_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </clipPath>
        </defs>

        {/* Graticulado aeronáutico */}
        <g stroke="var(--color-hairline-dark)" strokeWidth="1.4" opacity="0.8">
          {[160, 330, 500, 670].map((y) => (
            <line key={`h${y}`} x1="30" y1={y} x2="970" y2={y} strokeDasharray="4 14" />
          ))}
          {[190, 380, 570, 760].map((x) => (
            <line key={`v${x}`} x1={x} y1="50" x2={x} y2="870" strokeDasharray="4 14" />
          ))}
        </g>

        {/* Arco de voo GRU → BNE */}
        <motion.path
          d={ARC}
          fill="none"
          stroke="var(--color-pacific)"
          strokeWidth="2.4"
          strokeDasharray="10 12"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 0.9 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <text x="22" y="618" className="font-mono" fontSize="21" fill="var(--color-muted-dark)">
          GRU
        </text>

        {/* Terra */}
        <g>
          {AUSTRALIA_PATHS.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="url(#oz-fill)"
              stroke="var(--color-muted-dark)"
              strokeOpacity="0.7"
              strokeWidth="3.6"
              strokeLinejoin="round"
            />
          ))}
        </g>
        <g clipPath="url(#oz-clip)">
          <rect x="0" y="0" width="1000" height="900" fill="url(#oz-shade)" />
          <g stroke="var(--color-pacific)" strokeOpacity="0.16" strokeWidth="1.3" fill="none">
            {[220, 320, 420, 520, 620].map((y) => (
              <path key={`t${y}`} d={`M120 ${y} C 380 ${y - 24}, 660 ${y + 24}, 940 ${y}`} />
            ))}
          </g>
        </g>

        {/* Nós das cidades */}
        {CITIES.map((c) => {
          const isActive = active === c.id;
          const l = LABEL[c.id] ?? { dx: 18, dy: 6, anchor: 'start' as const };
          const ins = NODE_INSET[c.id] ?? { dx: 0, dy: 0 };
          const nx = c.x + ins.dx;
          const ny = c.y + ins.dy;
          return (
            <g
              key={c.id}
              role="button"
              tabIndex={0}
              aria-label={`Selecionar ${c.name}`}
              aria-pressed={isActive}
              onClick={() => onSelect(c.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(c.id);
                }
              }}
              className="cursor-pointer outline-none"
            >
              <circle
                cx={nx}
                cy={ny}
                r={isActive ? 20 : 13}
                fill="var(--color-amber)"
                opacity={isActive ? 0.24 : 0.14}
                className={isActive ? 'animate-pulse-dot' : ''}
              />
              <circle
                cx={nx}
                cy={ny}
                r={isActive ? 8 : 6}
                fill={isActive ? 'var(--color-amber)' : 'var(--color-amber-glow)'}
                stroke="var(--color-abyss)"
                strokeWidth="2"
              />
              <text
                x={nx + l.dx}
                y={ny + l.dy}
                textAnchor={l.anchor}
                className="font-mono"
                fontSize={isActive ? 23 : 19}
                letterSpacing="2"
                fill={isActive ? 'var(--color-amber)' : 'var(--color-muted-dark)'}
              >
                {c.iata}
              </text>
              <circle cx={nx} cy={ny} r="30" fill="transparent" />
            </g>
          );
        })}

        <text
          x="40"
          y="862"
          className="font-mono"
          fontSize="18"
          letterSpacing="0"
          fill="var(--color-muted-dark)"
          opacity="0.85"
        >
          OCEANO ÍNDICO
        </text>
        <text x="960" y="862" textAnchor="end" className="font-mono" fontSize="18" fill="var(--color-muted-dark)" opacity="0.85">
          OCEANO PACÍFICO
        </text>
      </svg>

      <div className="mono-label mt-2 flex items-center justify-between text-muted-dark">
        <span>
          {active === 'indeciso' ? '—' : `${CITY_BY_ID[active].name} · ${CITY_BY_ID[active].iata}`}
        </span>
        <span>GRU → BNE · ~{groupThousands(FLIGHT_INFO.gruToBneKm)} km</span>
      </div>
    </div>
  );
}
