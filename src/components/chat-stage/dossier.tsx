import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

import { useFlightPlan } from '@/lib/flight-plan/store';
import { STEPS, TOTAL_STEPS, dossierBadge } from '@/lib/flight-plan/steps';
import { CITY_BY_ID } from '@/lib/flight-plan/cities';
import {
  ESTIMATE_DISCLAIMER,
  FLIGHT_INFO,
  formatAud,
  formatBrl,
  groupThousands,
  timezoneDeltaLabel,
} from '@/lib/flight-plan/engine';
import { levelLabel } from '@/lib/flight-plan/whatsapp';
import { useReducedMotion } from '@/lib/motion';

/* Dossiê "GoWise Flight Plan" — cartão de embarque que se monta ao vivo (PRD §7.6). */

function RollingNumber({ value, prefix = '' }: { value: number; prefix?: string }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    if (reduced) {
      setShown(value);
      from.current = value;
      return;
    }
    const start = performance.now();
    const origin = from.current;
    const delta = value - origin;
    if (delta === 0) return;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 700);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(origin + delta * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
      else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, reduced]);

  return (
    <span className="data-mono">
      {prefix}
      {shown.toLocaleString('pt-BR')}
    </span>
  );
}

function Slot({
  label,
  filled,
  children,
  layoutId,
}: {
  label: string;
  filled: boolean;
  children: React.ReactNode;
  layoutId?: string;
}) {
  const layoutProps = layoutId ? { layoutId } : {};

  return (
    <div className="border-b border-dashed border-hairline-dark py-2.5 last:border-b-0">
      <div className="mono-label text-muted-dark">{label}</div>
      {filled ? (
        <motion.div
          {...layoutProps}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className="mt-1 text-[0.95rem] font-semibold text-on-dark"
        >
          {children}
        </motion.div>
      ) : (
        <div className="mono-label mt-1.5 text-muted-dark">AGUARDANDO DADOS...</div>
      )}
    </div>
  );
}

export function Dossier({ embedded = false }: { embedded?: boolean }) {
  const { plan, estimate, ready, ref, activeStep, complete } = useFlightPlan();
  const badge = dossierBadge(plan);
  const city =
    plan.preferredCity && plan.preferredCity !== 'indeciso'
      ? CITY_BY_ID[plan.preferredCity]
      : null;
  const done = Math.min(activeStep, TOTAL_STEPS);
  const stepLabel = Math.min(done + (ready || complete ? 0 : 1), TOTAL_STEPS);

  return (
    <aside
      aria-label="GoWise Flight Plan ao vivo"
      className={`relative overflow-hidden rounded-xl p-5 ${
        embedded ? '' : 'glass-dark border border-hairline-dark'
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-amber/10 blur-3xl"
      />

      <header className="flex items-start justify-between gap-3 border-b border-hairline-dark pb-3">
        <div>
          <div className="mono-label text-amber">GOWISE FLIGHT PLAN</div>
          <div className="mt-1 font-display text-2xl leading-none text-on-dark">
            Plano de Voo
          </div>
        </div>
        <div className="text-right">
          <div className="mono-label text-muted-dark">ROTA</div>
          <div className="data-mono text-sm text-on-dark">
            {String(stepLabel).padStart(2, '0')}/{String(TOTAL_STEPS).padStart(2, '0')}
          </div>
        </div>
      </header>

      {/* Barra de progresso estilo altitude */}
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-hairline-dark">
        <motion.div
          className="h-full rounded-full bg-amber"
          animate={{ width: `${(done / TOTAL_STEPS) * 100}%` }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        />
      </div>

      <div className="mt-3">
        <Slot label="Passageiro" filled={!!plan.name} layoutId="dossier-name">
          {plan.name}
          {plan.originCity ? (
            <span className="ml-1.5 text-[0.8rem] font-normal text-muted-dark">
              · {plan.originCity}
            </span>
          ) : null}
        </Slot>

        <Slot label="Perfil etário & estratégia" filled={plan.age !== null || !!badge}>
          <div className="flex flex-wrap items-center gap-2">
            {plan.age !== null ? (
              <span className="data-mono">{plan.age >= 60 ? '60+' : plan.age} anos</span>
            ) : null}
            {badge ? (
              <span className="mono-label rounded-full bg-eucalyptus/25 px-2.5 py-1 text-eucalyptus-glow">
                {badge}
              </span>
            ) : null}
          </div>
        </Slot>

        <Slot label="Nível de inglês & trilha" filled={!!plan.englishLevel} layoutId="dossier-level">
          <div className="flex flex-wrap items-center gap-2">
            <span>{levelLabel(plan.englishLevel)}</span>
            {estimate ? (
              <span className="mono-label rounded-full border border-amber/40 px-2.5 py-1 text-amber">
                {estimate.track}
              </span>
            ) : null}
          </div>
        </Slot>

        <Slot label="Estrutura da viagem" filled={!!plan.companion} layoutId="dossier-crew">
          {plan.companion === 'sozinho'
            ? 'Individual'
            : plan.companion === 'casal'
              ? 'Casal'
              : plan.companion === 'familia'
                ? 'Com família / filhos'
                : '—'}
        </Slot>

        <Slot label="Destino alvo" filled={!!plan.preferredCity} layoutId="dossier-city">
          {city ? (
            <span className="flex items-center gap-2">
              {city.name}
              <span className="mono-label text-pacific">{city.iata}</span>
              {plan.preselectedFromMap ? (
                <span className="mono-label rounded-full bg-amber/15 px-2 py-0.5 text-amber">
                  pré-selecionada
                </span>
              ) : null}
            </span>
          ) : null}
        </Slot>

        <Slot label="Janela de embarque" filled={!!plan.timeline}>
          {plan.timeline === '3-6-meses'
            ? '3 a 6 meses · janela apertada'
            : plan.timeline === '6-12-meses'
              ? '6 a 12 meses · janela ideal'
              : plan.timeline === '2027-mais'
                ? '2027 ou mais pra frente'
                : plan.timeline === 'pesquisando'
                  ? 'Ainda pesquisando'
                  : null}
        </Slot>

        {plan.originCity ? (
          <div className="mono-label mt-2 text-muted-dark">
            {timezoneDeltaLabel()} · ~{groupThousands(FLIGHT_INFO.gruToBneKm)} km de voo
          </div>
        ) : null}
      </div>

      {/* Estimativa */}
      <div className="mt-3 rounded-lg border border-hairline-dark bg-abyss/50 p-3.5">
        <div className="mono-label text-muted-dark">Investimento inicial estimado</div>
        {estimate ? (
          <>
            <div className="mt-1.5 flex items-baseline gap-2 text-xl font-bold text-on-dark">
              <RollingNumber value={estimate.audMin} prefix="AUD " />
              <span className="text-muted-dark">–</span>
              <RollingNumber value={estimate.audMax} />
            </div>
            <div className="data-mono mt-0.5 text-sm text-amber">
              {formatBrl(estimate.brlMin)} – {formatBrl(estimate.brlMax)}
            </div>
          </>
        ) : (
          <div className="mono-label mt-1.5 text-muted-dark">AGUARDANDO DADOS...</div>
        )}
        <p className="mt-2 text-[0.7rem] leading-snug text-muted-dark">
          {ESTIMATE_DISCLAIMER}
        </p>
      </div>

      {ready ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.82, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: -3 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className="mt-3 rounded-lg border-2 border-amber px-3.5 py-2.5"
        >
          <div className="mono-label text-amber">STATUS: FLIGHT PLAN READY</div>
          <div className="data-mono mt-0.5 text-sm text-amber-glow">REF #{ref}</div>
        </motion.div>
      ) : null}

      <div className="mono-label mt-3 flex items-center justify-between text-muted-dark">
        <span>GRU → {city ? city.iata : 'BNE'}</span>
        <span>{STEPS.length} ETAPAS</span>
      </div>
    </aside>
  );
}

export { formatAud };
