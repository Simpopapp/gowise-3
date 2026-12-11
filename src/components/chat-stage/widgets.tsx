import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';

import { useFlightPlan } from '@/lib/flight-plan/store';
import { STEPS } from '@/lib/flight-plan/steps';
import { CITIES, CITY_BY_ID } from '@/lib/flight-plan/cities';
import { recommendCity } from '@/lib/flight-plan/engine';
import type { AusCity, EnglishLevel, StartTimeline, TravelCompanion } from '@/lib/flight-plan/types';
import { useReducedMotion } from '@/lib/motion';

/* ————————————————————————————————————————————————————————————————
   Micro-widgets artesanais do Chat Diagnóstico (PRD §7.6).
   Cada widget confirma uma resposta e o reducer avança a etapa.
   ———————————————————————————————————————————————————————————————— */

/**
 * Foca o campo ao montar SEM rolar a página — `autoFocus` do browser
 * arrastava o visitante para o chat logo depois do load.
 */
function useFocusOnMount<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const t = window.setTimeout(() => ref.current?.focus({ preventScroll: true }), 60);
    return () => window.clearTimeout(t);
  }, []);
  return ref;
}

function MagneticButton({
  children,
  onClick,
  disabled,
  tone = 'amber',
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  tone?: 'amber' | 'ghost';
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const reduced = useReducedMotion();

  return (
    <motion.button
      ref={ref}
      type="button"
      disabled={disabled}
      onClick={onClick}
      onPointerMove={(e) => {
        if (reduced || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
        ref.current.style.transform = `translate(${dx}px, ${dy}px)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = 'translate(0px, 0px)';
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      className={
        tone === 'amber'
          ? 'inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-bold text-abyss transition-shadow hover:glow-amber disabled:opacity-40'
          : 'inline-flex items-center gap-2 rounded-full border border-hairline-dark px-6 py-3 text-sm font-semibold text-on-dark transition-colors hover:border-amber/60 disabled:opacity-40'
      }
    >
      {children}
    </motion.button>
  );
}

function FieldShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-1 rounded-xl border border-hairline-dark bg-slate-teal/45 p-4 backdrop-blur-sm sm:p-5">
      {children}
    </div>
  );
}

/* — Step 0 · nome ——————————————————————————————————————————————— */
function NameWidget() {
  const { plan, patch } = useFlightPlan();
  const [value, setValue] = useState(plan.name);
  const inputRef = useFocusOnMount<HTMLInputElement>();

  return (
    <FieldShell>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (value.trim().length >= 2) patch({ name: value.trim() });
        }}
        className="space-y-3"
      >
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Seu nome ou apelido..."
          aria-label="Seu nome ou apelido"
          className="w-full border-b border-hairline-dark bg-transparent pb-2 font-display text-3xl text-on-dark outline-none placeholder:text-muted-dark/50 focus:border-amber"
        />
        <MagneticButton onClick={() => value.trim().length >= 2 && patch({ name: value.trim() })}>
          Confirmar nome ↗
        </MagneticButton>
      </form>
    </FieldShell>
  );
}

/* — Step 1 · dial de idade ——————————————————————————————————————— */
const AGE_CHIPS: { label: string; value: number }[] = [
  { label: '18–24', value: 21 },
  { label: '25–29', value: 27 },
  { label: '30–39', value: 34 },
  { label: '40+', value: 45 },
];

function AgeWidget() {
  const { plan, patch } = useFlightPlan();
  const [age, setAge] = useState(plan.age ?? 24);

  return (
    <FieldShell>
      <div className="flex items-end justify-between">
        <div className="data-mono text-5xl font-bold text-amber">
          {age >= 60 ? '60+' : age}
          <span className="ml-1 text-base text-muted-dark">anos</span>
        </div>
        <div className="mono-label text-muted-dark">16 —— 60+</div>
      </div>

      <input
        type="range"
        min={16}
        max={60}
        step={1}
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
        aria-label="Sua idade atual"
        aria-valuetext={age >= 60 ? '60 ou mais anos' : `${age} anos`}
        className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-hairline-dark accent-amber"
        style={{
          background: `linear-gradient(90deg, var(--color-amber) ${((age - 16) / 44) * 100}%, oklch(0.9585 0.0098 87.47 / 0.14) ${((age - 16) / 44) * 100}%)`,
        }}
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {AGE_CHIPS.map((chip) => (
          <button
            key={chip.label}
            type="button"
            onClick={() => setAge(chip.value)}
            className={`mono-label rounded-full border px-3.5 py-2 transition-colors ${
              Math.abs(age - chip.value) <= 3
                ? 'border-amber bg-amber/15 text-amber'
                : 'border-hairline-dark text-muted-dark hover:border-amber/50 hover:text-on-dark'
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <MagneticButton onClick={() => patch({ age })}>
          {age >= 30 ? 'Tenho essa idade — plano 30+' : 'Confirmar idade ↗'}
        </MagneticButton>
      </div>
    </FieldShell>
  );
}

/* — Step 2 · origem (combobox) ————————————————————————————————— */
const PLACES: { city: string; country: string }[] = [
  { city: 'São Paulo', country: 'Brasil' },
  { city: 'Campinas', country: 'Brasil' },
  { city: 'Rio de Janeiro', country: 'Brasil' },
  { city: 'Belo Horizonte', country: 'Brasil' },
  { city: 'Curitiba', country: 'Brasil' },
  { city: 'Porto Alegre', country: 'Brasil' },
  { city: 'Florianópolis', country: 'Brasil' },
  { city: 'Brasília', country: 'Brasil' },
  { city: 'Salvador', country: 'Brasil' },
  { city: 'Recife', country: 'Brasil' },
  { city: 'Fortaleza', country: 'Brasil' },
  { city: 'Goiânia', country: 'Brasil' },
  { city: 'Manaus', country: 'Brasil' },
  { city: 'Lisboa', country: 'Portugal' },
  { city: 'Porto', country: 'Portugal' },
  { city: 'Dublin', country: 'Irlanda' },
  { city: 'Toronto', country: 'Canadá' },
  { city: 'Auckland', country: 'Nova Zelândia' },
];

function OriginWidget() {
  const { plan, patch } = useFlightPlan();
  const [query, setQuery] = useState(
    plan.originCity ? `${plan.originCity}, ${plan.originCountry}` : '',
  );
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(0);
  const inputRef = useFocusOnMount<HTMLInputElement>();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PLACES.slice(0, 8);
    return PLACES.filter((p) =>
      `${p.city}, ${p.country}`.toLowerCase().includes(q),
    ).slice(0, 8);
  }, [query]);

  const choose = (p: { city: string; country: string }) => {
    setQuery(`${p.city}, ${p.country}`);
    setOpen(false);
    patch({ originCity: p.city, originCountry: p.country });
  };

  const freeText = () => {
    const [city, country] = query.split(',').map((s) => s.trim());
    if (!city) return;
    patch({ originCity: city, originCountry: country || 'Brasil' });
  };

  return (
    <FieldShell>
      <div className="mb-3 flex flex-wrap gap-2">
        {PLACES.slice(0, 5).map((p) => (
          <button
            key={p.city}
            type="button"
            onClick={() => choose(p)}
            className="mono-label rounded-full border border-hairline-dark px-3 py-1.5 text-muted-dark transition-colors hover:border-amber/50 hover:text-on-dark"
          >
            {p.city}
          </button>
        ))}
      </div>

      <div className="relative">
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setCursor(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setCursor((c) => Math.min(c + 1, matches.length - 1));
            } else if (e.key === 'ArrowUp') {
              e.preventDefault();
              setCursor((c) => Math.max(c - 1, 0));
            } else if (e.key === 'Enter') {
              e.preventDefault();
              const pick = matches[cursor];
              if (pick && open) choose(pick);
              else freeText();
            } else if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
          placeholder="Cidade, País"
          aria-label="Cidade e país onde você mora"
          role="combobox"
          aria-expanded={open}
          className="w-full rounded-lg border border-hairline-dark bg-abyss/50 px-4 py-3 text-lg text-on-dark outline-none placeholder:text-muted-dark/50 focus:border-amber"
        />
        {open && matches.length > 0 ? (
          <ul className="absolute z-20 mt-2 max-h-56 w-full overflow-y-auto rounded-lg border border-hairline-dark bg-slate-teal p-1 shadow-2xl">
            {matches.map((p, i) => (
              <li key={`${p.city}-${p.country}`}>
                <button
                  type="button"
                  onMouseEnter={() => setCursor(i)}
                  onClick={() => choose(p)}
                  className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                    i === cursor ? 'bg-amber/15 text-amber' : 'text-on-dark/80 hover:bg-abyss/50'
                  }`}
                >
                  {p.city}, {p.country}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-4">
        <MagneticButton onClick={freeText}>Confirmar origem ↗</MagneticButton>
      </div>
    </FieldShell>
  );
}

/* — Step 3 · nível de inglês ———————————————————————————————————— */
const LEVELS: { id: EnglishLevel; title: string; example: string; trail: string }[] = [
  {
    id: 'basico',
    title: 'Básico',
    example: 'Entendo palavras soltas ou ainda travo pra conversar.',
    trail: 'ELICOS',
  },
  {
    id: 'intermediario',
    title: 'Intermediário',
    example: 'Me viro no dia a dia, mas quero fluência ou partir pra um college.',
    trail: 'Inglês + VET',
  },
  {
    id: 'avancado',
    title: 'Avançado',
    example: 'Consigo trabalhar, assistir aulas ou fazer entrevistas em inglês.',
    trail: 'VET / Higher Ed',
  },
];

function EnglishWidget() {
  const { patch } = useFlightPlan();
  return (
    <FieldShell>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {LEVELS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => patch({ englishLevel: l.id })}
            className="group rounded-lg border border-hairline-dark bg-abyss/40 p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-amber/60 hover:glow-amber"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl text-on-dark">{l.title}</span>
              <span className="mono-label text-amber">{l.trail}</span>
            </div>
            <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted-dark">{l.example}</p>
          </button>
        ))}
      </div>
    </FieldShell>
  );
}

/* — Step 4 · crew selector ————————————————————————————————————— */
const CREW: { id: TravelCompanion; title: string; note: string }[] = [
  { id: 'sozinho', title: 'Só eu (Solo)', note: 'Visto de estudante individual' },
  { id: 'casal', title: 'Em Casal', note: 'Visto de acompanhante incluído' },
  { id: 'familia', title: 'Com Família / Filhos', note: 'Moradia maior + dependentes' },
];

function CrewWidget() {
  const { patch } = useFlightPlan();
  return (
    <FieldShell>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {CREW.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => patch({ companion: c.id })}
            className="rounded-lg border border-hairline-dark bg-abyss/40 p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-amber/60 hover:glow-amber"
          >
            <span className="font-display text-lg text-on-dark">{c.title}</span>
            <p className="mt-1 text-[0.75rem] text-muted-dark">{c.note}</p>
          </button>
        ))}
      </div>
    </FieldShell>
  );
}

/* — Step 5 · cidade ————————————————————————————————————————————— */
function CityWidget() {
  const { plan, patch } = useFlightPlan();
  const rec = useMemo(
    () =>
      recommendCity({
        age: plan.age,
        englishLevel: plan.englishLevel,
        companion: plan.companion,
        timeline: plan.timeline,
      }),
    [plan.age, plan.englishLevel, plan.companion, plan.timeline],
  );

  return (
    <FieldShell>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {CITIES.map((c) => {
          const active = plan.preferredCity === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => patch({ preferredCity: c.id as AusCity })}
              className={`flex items-center justify-between gap-3 rounded-lg border p-3.5 text-left transition-all hover:-translate-y-0.5 ${
                active ? 'border-amber bg-amber/10' : 'border-hairline-dark bg-abyss/40 hover:border-amber/50'
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-lg text-on-dark">{c.name}</span>
                  <span className="mono-label text-pacific">{c.iata}</span>
                </div>
                <p className="text-[0.75rem] text-muted-dark">{c.headline}</p>
              </div>
              <span className="mono-label shrink-0 text-amber">{c.cost}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => patch({ preferredCity: rec.city as AusCity })}
        className="mt-2.5 w-full rounded-lg border border-dashed border-hairline-dark px-3.5 py-3 text-left transition-colors hover:border-amber/60"
      >
        <span className="mono-label text-amber">Ainda não decidi → recomendação do Zé</span>
        <p className="mt-1 text-[0.8rem] text-muted-dark">{rec.reason}</p>
      </button>
    </FieldShell>
  );
}

/* — Step 6 · timeline ——————————————————————————————————————————— */
const WINDOWS: { id: StartTimeline; title: string; badge: string; tone: string }[] = [
  { id: '3-6-meses', title: 'Nos próximos 3 a 6 meses', badge: 'Janela apertada', tone: 'text-amber' },
  { id: '6-12-meses', title: 'Entre 6 e 12 meses', badge: 'Janela ideal', tone: 'text-eucalyptus' },
  { id: '2027-mais', title: 'Em 2027 ou mais pra frente', badge: 'Tempo ótimo', tone: 'text-pacific' },
  { id: 'pesquisando', title: 'Ainda estou pesquisando datas', badge: 'Sem pressa', tone: 'text-muted-dark' },
];

function TimelineWidget() {
  const { patch } = useFlightPlan();
  return (
    <FieldShell>
      <div className="space-y-2">
        {WINDOWS.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => patch({ timeline: w.id })}
            className="flex w-full items-center justify-between gap-3 rounded-lg border border-hairline-dark bg-abyss/40 px-3.5 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-amber/50"
          >
            <span className="text-sm text-on-dark">{w.title}</span>
            <span className={`mono-label shrink-0 ${w.tone}`}>{w.badge}</span>
          </button>
        ))}
      </div>
    </FieldShell>
  );
}

/* — Step 7 · contato ———————————————————————————————————————————— */
const DDIS = ['+55', '+61', '+351', '+1', '+44'];

function ContactWidget() {
  const { plan, patch } = useFlightPlan();
  const [ddi, setDdi] = useState('+55');
  const [number, setNumber] = useState('');
  const [email, setEmail] = useState(plan.email ?? '');

  const commit = () => {
    const digits = number.replace(/\D/g, '');
    if (digits.length < 8) return;
    patch({
      whatsapp: `${ddi} ${digits}`,
      ...(email.trim() ? { email: email.trim() } : {}),
    });
  };

  return (
    <FieldShell>
      <div className="flex gap-2">
        <select
          value={ddi}
          onChange={(e) => setDdi(e.target.value)}
          aria-label="DDI do WhatsApp"
          className="data-mono rounded-lg border border-hairline-dark bg-abyss/60 px-3 py-3 text-on-dark outline-none focus:border-amber"
        >
          {DDIS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <input
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          inputMode="tel"
          placeholder="99999 8888"
          aria-label="Número do WhatsApp"
          className="data-mono flex-1 rounded-lg border border-hairline-dark bg-abyss/50 px-4 py-3 text-on-dark outline-none placeholder:text-muted-dark/50 focus:border-amber"
        />
      </div>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        placeholder="E-mail (opcional)"
        aria-label="E-mail opcional"
        className="mt-2 w-full rounded-lg border border-hairline-dark bg-abyss/50 px-4 py-3 text-sm text-on-dark outline-none placeholder:text-muted-dark/50 focus:border-amber"
      />
      <div className="mt-4">
        <MagneticButton onClick={commit}>Fechar meu Plano de Voo ↗</MagneticButton>
      </div>
    </FieldShell>
  );
}

export function WidgetRouter({ stepIndex }: { stepIndex: number }) {
  const step = STEPS[stepIndex];
  switch (step?.widget) {
    case 'name':
      return <NameWidget />;
    case 'age':
      return <AgeWidget />;
    case 'origin':
      return <OriginWidget />;
    case 'english':
      return <EnglishWidget />;
    case 'crew':
      return <CrewWidget />;
    case 'city':
      return <CityWidget />;
    case 'timeline':
      return <TimelineWidget />;
    case 'contact':
      return <ContactWidget />;
    default:
      return null;
  }
}

export { CITY_BY_ID };
