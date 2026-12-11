import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

import { useFlightPlan } from '@/lib/flight-plan/store';
import { STEPS, firstIncompleteStep, TOTAL_STEPS } from '@/lib/flight-plan/steps';
import {
  cityLabel,
  companionLabel,
  levelLabel,
  timelineLabel,
} from '@/lib/flight-plan/whatsapp';
import { SPRING_CARD, useReducedMotion } from '@/lib/motion';
import type { StudentFlightPlan } from '@/lib/flight-plan/types';
import { WidgetRouter } from './widgets';
import { Handoff } from './handoff';

/** Texto da bolha de resposta do usuário para uma etapa já respondida. */
export function answerText(stepId: string, plan: StudentFlightPlan): string {
  switch (stepId) {
    case 'name':
      return plan.name.trim() || '—';
    case 'age':
      return plan.age === null ? '—' : plan.age >= 60 ? '60+ anos' : `${plan.age} anos`;
    case 'origin':
      return [plan.originCity, plan.originCountry].filter(Boolean).join(', ') || '—';
    case 'english':
      return levelLabel(plan.englishLevel);
    case 'companion':
      return companionLabel(plan.companion);
    case 'city':
      return cityLabel(plan.preferredCity);
    case 'timeline':
      return timelineLabel(plan.timeline);
    case 'contact':
      return [plan.whatsapp, plan.email].filter(Boolean).join(' · ') || '—';
    default:
      return '—';
  }
}

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-teal/70 px-3.5 py-2.5">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 rounded-full bg-muted-dark animate-blink"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </span>
  );
}

function ZeBubble({ text, animate }: { text: string; animate: boolean }) {
  if (!animate) {
    return <p className="max-w-[46ch] text-[0.95rem] leading-[1.65] text-on-dark/90">{text}</p>;
  }
  return (
    <motion.p
      initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-[46ch] text-[0.95rem] leading-[1.65] text-on-dark/90"
    >
      {text}
    </motion.p>
  );
}

function UserBubble({ text, onEdit }: { text: string; onEdit: () => void }) {
  return (
    <motion.div layout {...SPRING_CARD} className="flex justify-end">
      <button
        type="button"
        onClick={onEdit}
        title="Clique para editar esta resposta"
        className="group inline-flex max-w-[80%] items-center gap-2.5 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-md bg-amber px-4 py-2.5 text-left text-[0.9rem] font-semibold text-abyss transition-shadow hover:glow-amber"
      >
        <span>{text}</span>
        <span className="mono-label text-abyss/60 opacity-0 transition-opacity group-hover:opacity-100">
          editar
        </span>
      </button>
    </motion.div>
  );
}

export function Dialogue() {
  const { plan, activeStep, goToStep } = useFlightPlan();
  const reduced = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const answeredCount = useMemo(() => firstIncompleteStep(plan), [plan]);
  const complete = answeredCount === TOTAL_STEPS;
  const active = STEPS[Math.min(activeStep, TOTAL_STEPS - 1)];

  const askLines = useMemo(() => (active ? active.ask(plan) : []), [active, plan]);
  const [revealed, setRevealed] = useState(reduced ? askLines.length : 0);

  useEffect(() => {
    if (reduced) {
      setRevealed(askLines.length);
      return;
    }
    setRevealed(0);
    const timers: number[] = [];
    askLines.forEach((_, i) => {
      timers.push(window.setTimeout(() => setRevealed(i + 1), 320 + i * 460));
    });
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [askLines, reduced]);

  const typing = !reduced && revealed < askLines.length;

  // Mantém o fim do histórico (e o cartão final) visível.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';
    const toBottom = () => el.scrollTo({ top: el.scrollHeight, behavior });
    toBottom();
    const t = window.setTimeout(toBottom, 420);
    return () => window.clearTimeout(t);
  }, [revealed, answeredCount, complete, reduced]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label="Conversa com o Zé"
        className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-7"
      >
        {/* min-h-full + justify-end: conteúdo curto fica ancorado embaixo,
            conteúdo longo rola sem cortar o topo. */}
        <div className="flex min-h-full flex-col justify-end gap-5">
          {STEPS.slice(0, answeredCount).map((step, i) => (
            <div key={step.id} className="space-y-3">
              {step.ask(plan).map((line, j) => (
                <ZeBubble key={`${step.id}-${j}`} text={line} animate={false} />
              ))}
              {step.reinforce?.(plan) ? (
                <ZeBubble text={step.reinforce!(plan)!} animate={false} />
              ) : null}
              <UserBubble text={answerText(step.id, plan)} onEdit={() => goToStep(i)} />
            </div>
          ))}

          {!complete && active ? (
            <div className="space-y-3">
              {askLines.slice(0, revealed).map((line, j) => (
                <ZeBubble key={`${active.id}-${j}`} text={line} animate={!reduced} />
              ))}
              {typing ? <TypingDots /> : null}
              <AnimatePresence mode="wait">
                {!typing && revealed >= askLines.length ? (
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <WidgetRouter stepIndex={activeStep} />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ) : null}

          {complete ? <Handoff /> : null}
        </div>
      </div>
    </div>
  );
}
