import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

import { useFlightPlan } from '@/lib/flight-plan/store';
import { TOTAL_STEPS } from '@/lib/flight-plan/steps';
import { useClock, BRISBANE_TZ } from '@/lib/clocks';
import { useIsDesktop } from '@/lib/motion';
import { Dialogue } from './dialogue';
import { Dossier } from './dossier';
import { MobileDossier } from './mobile-dossier';

/* O palco principal: Chat Diagnóstico + Dossiê em tempo real (PRD §7.6). */

function ChatHeader() {
  const { activeStep, reset } = useFlightPlan();
  const clock = useClock(BRISBANE_TZ);

  return (
    <header className="flex items-center gap-3 border-b border-hairline-dark px-5 py-4 sm:px-7">
      <div className="relative">
        <div className="grid size-11 place-items-center rounded-full bg-amber font-display text-lg text-abyss">
          Z
        </div>
        <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-abyss bg-eucalyptus animate-pulse-dot" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-bold text-on-dark">Zé • Consultor em Brisbane</div>
        <div className="mono-label text-muted-dark">
          Online na Austrália {clock ? `· ${clock} AEST` : ''}
        </div>
      </div>

      <div className="hidden items-center gap-2 sm:flex">
        <div className="mono-label text-muted-dark">
          {String(Math.min(activeStep + 1, TOTAL_STEPS)).padStart(2, '0')}/
          {String(TOTAL_STEPS).padStart(2, '0')}
        </div>
        <div className="h-1 w-20 overflow-hidden rounded-full bg-hairline-dark">
          <motion.div
            className="h-full rounded-full bg-amber"
            animate={{ width: `${(Math.min(activeStep, TOTAL_STEPS) / TOTAL_STEPS) * 100}%` }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={reset}
        title="Reiniciar o plano"
        className="inline-flex items-center gap-1.5 rounded-full border border-hairline-dark px-3 py-1.5 text-[0.68rem] font-semibold text-muted-dark transition-colors hover:border-amber/60 hover:text-on-dark"
      >
        <RotateCcw className="size-3" />
        Reiniciar
      </button>
    </header>
  );
}

export function ChatStage() {
  const isDesktop = useIsDesktop();

  return (
    <section
      id="flight-plan"
      aria-label="Chat Diagnóstico GoWise Flight Plan"
      className="relative min-h-[92vh] border-y border-hairline-dark bg-abyss py-10 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-4xl leading-none text-on-dark sm:text-5xl">
            O <em className="text-amber">Plano de Voo</em> começa aqui
          </h2>
          <p className="mono-label max-w-sm text-muted-dark">
            Sete perguntas rápidas com o Zé. Seu dossiê se monta ao vivo na tela.
          </p>        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)]">
          <div className="glass-dark flex min-h-[70vh] flex-col overflow-hidden rounded-xl border border-hairline-dark">
            <ChatHeader />
            <Dialogue />
          </div>

          {isDesktop ? (
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Dossier />
            </div>
          ) : (
            <MobileDossier />
          )}
        </div>
      </div>
    </section>
  );
}
