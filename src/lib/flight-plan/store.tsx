import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { EMPTY_PLAN, type Estimate, type StudentFlightPlan } from './types';
import { estimateRange } from './engine';
import { firstIncompleteStep, isPlanComplete, TOTAL_STEPS } from './steps';

const STORAGE_KEY = 'gowise:flight-plan:v1';

export interface FlightPlanState {
  plan: StudentFlightPlan;
  savedPlan: StudentFlightPlan | null;
  hydrated: boolean;
  activeStep: number;
  ready: boolean;
  ref: string;
}

type Action =
  | { type: 'hydrated' }
  | { type: 'setSaved'; plan: StudentFlightPlan }
  | { type: 'hydrate'; plan: StudentFlightPlan; activeStep: number }
  | { type: 'patch'; patch: Partial<StudentFlightPlan> }
  | { type: 'goto'; step: number }
  | { type: 'ready'; ref: string }
  | { type: 'reset'; plan: StudentFlightPlan };

function applyPatch(plan: StudentFlightPlan, patch: Partial<StudentFlightPlan>): StudentFlightPlan {
  const next: Record<string, unknown> = { ...plan };
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) delete next[key];
    else next[key] = value;
  }
  return next as unknown as StudentFlightPlan;
}

function reducer(state: FlightPlanState, action: Action): FlightPlanState {
  switch (action.type) {
    case 'hydrated':
      return { ...state, hydrated: true };
    case 'setSaved':
      return { ...state, savedPlan: action.plan };
    case 'hydrate':
      return { ...state, plan: action.plan, activeStep: action.activeStep, ready: false, savedPlan: null };
    case 'patch': {
      const next = applyPatch(state.plan, action.patch);
      return { ...state, plan: next, activeStep: firstIncompleteStep(next) };
    }
    case 'goto':
      return { ...state, activeStep: Math.max(0, Math.min(TOTAL_STEPS - 1, action.step)) };
    case 'ready':
      return { ...state, ready: true, ref: action.ref };
    case 'reset':
      return { ...state, plan: action.plan, activeStep: 0, ready: false, ref: '', savedPlan: null };
    default:
      return state;
  }
}

function newId(): string {
  const c = globalThis.crypto;
  if (c && typeof c.randomUUID === 'function') return c.randomUUID();
  return `gw-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function newRef(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 4; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)] ?? 'X';
  }
  return `GW-${out}`;
}

export function newSessionPlan(): StudentFlightPlan {
  return { ...EMPTY_PLAN, sessionId: newId(), createdAt: new Date().toISOString() };
}

function readSaved(): StudentFlightPlan | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const merged = { ...EMPTY_PLAN, ...(parsed as Partial<StudentFlightPlan>) };
    return merged as StudentFlightPlan;
  } catch {
    return null;
  }
}

export interface FlightPlanContextValue extends FlightPlanState {
  estimate: Estimate | null;
  complete: boolean;
  patch: (patch: Partial<StudentFlightPlan>) => void;
  advance: () => void;
  goToStep: (step: number) => void;
  markReady: () => string;
  reset: () => void;
  resumeSaved: () => void;
  discardSaved: () => void;
  preselectCity: (city: StudentFlightPlan['preferredCity']) => void;
}

const FlightPlanContext = createContext<FlightPlanContextValue | null>(null);

export function FlightPlanProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    plan: newSessionPlan(),
    savedPlan: null,
    hydrated: false,
    activeStep: 0,
    ready: false,
    ref: '',
  }));

  // Leitura de sessionStorage só depois da hidratação (nunca no initializer).
  // O plano salvo não é aplicado automaticamente: vira banner de retomada.
  useEffect(() => {
    const saved = readSaved();
    if (saved) dispatch({ type: 'setSaved', plan: saved });
    dispatch({ type: 'hydrated' });
  }, []);

  // Persistência em debounce.
  const timer = useRef<number | null>(null);
  useEffect(() => {
    if (!state.hydrated) return;
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state.plan));
      } catch {
        /* armazenamento indisponível: o plano continua em memória */
      }
    }, 200);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [state.plan, state.hydrated]);

  const patch = useCallback((next: Partial<StudentFlightPlan>) => {
    dispatch({ type: 'patch', patch: next });
  }, []);

  const advance = useCallback(() => {
    dispatch({ type: 'goto', step: firstIncompleteStep(state.plan) });
  }, [state.plan]);

  const goToStep = useCallback((step: number) => {
    dispatch({ type: 'goto', step });
  }, []);

  const markReady = useCallback(() => {
    const ref = newRef();
    dispatch({ type: 'ready', ref });
    return ref;
  }, []);

  const reset = useCallback(() => {
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    dispatch({ type: 'reset', plan: newSessionPlan() });
  }, []);

  const resumeSaved = useCallback(() => {
    const saved = readSaved();
    if (!saved) return;
    dispatch({ type: 'hydrate', plan: saved, activeStep: firstIncompleteStep(saved) });
  }, []);

  const discardSaved = useCallback(() => {
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    dispatch({ type: 'reset', plan: newSessionPlan() });
  }, []);

  const preselectCity = useCallback((city: StudentFlightPlan['preferredCity']) => {
    dispatch({ type: 'patch', patch: { preferredCity: city ?? null, preselectedFromMap: true } });
  }, []);

  const estimate = useMemo(() => estimateRange(state.plan), [state.plan]);
  const complete = useMemo(() => isPlanComplete(state.plan), [state.plan]);

  const value: FlightPlanContextValue = {
    ...state,
    estimate,
    complete,
    patch,
    advance,
    goToStep,
    markReady,
    reset,
    resumeSaved,
    discardSaved,
    preselectCity,
  };

  return <FlightPlanContext.Provider value={value}>{children}</FlightPlanContext.Provider>;
}

export function useFlightPlan(): FlightPlanContextValue {
  const ctx = useContext(FlightPlanContext);
  if (!ctx) throw new Error('useFlightPlan precisa estar dentro de <FlightPlanProvider>');
  return ctx;
}
