import type {
  AusCity,
  CityRecommendation,
  EnglishLevel,
  Estimate,
  StartTimeline,
  StudentFlightPlan,
  TravelCompanion,
} from './types';
import { CITY_BY_ID } from './cities';

// Motor determinístico e puro (PRD §9). Sem React, sem rede, sem Date.now().
// Os valores abaixo são FAIXAS EDUCATIVAS configuráveis, placeholders honestos a
// confirmar com a GoWise — nunca são apresentados como preço de escola.

export const BASE_AUD: Record<EnglishLevel, { min: number; max: number }> = {
  basico: { min: 3600, max: 5200 },
  intermediario: { min: 4800, max: 7400 },
  avancado: { min: 6900, max: 11500 },
};

export const SETUP_AUD = { min: 2800, max: 4200 };
export const VISA_FEE_AUD = 1600;
export const FX_BRL_PER_AUD = 3.7;

export const CITY_INDEX: Record<AusCity, number> = {
  brisbane: CITY_BY_ID.brisbane.costIndex,
  'gold-coast': CITY_BY_ID['gold-coast'].costIndex,
  sydney: CITY_BY_ID.sydney.costIndex,
  melbourne: CITY_BY_ID.melbourne.costIndex,
  perth: CITY_BY_ID.perth.costIndex,
  indeciso: 1.09,
};

export const COMPANION_MULTIPLIER: Record<TravelCompanion, number> = {
  sozinho: 1.0,
  casal: 1.72,
  familia: 2.35,
};

export const ESTIMATE_DISCLAIMER =
  'Estimativa educativa para planejamento inicial (visto + primeiros meses + curso inicial). Valores exatos dependem de promoções vigentes dos colleges e câmbio do dia.';

const TRACK_BY_LEVEL: Record<EnglishLevel, string> = {
  basico: 'Curso de Inglês (ELICOS) + Planejamento de Progressão',
  intermediario: 'Inglês Intensivo Curto ou Curso Técnico (VET)',
  avancado: 'Cursos Técnicos (VET), Graduação ou Pós-Graduação',
};

export function suggestTrack(level: EnglishLevel): string {
  return TRACK_BY_LEVEL[level];
}

export function cityIndex(city: AusCity): number {
  return CITY_INDEX[city];
}

export function companionMultiplier(companion: TravelCompanion): number {
  return COMPANION_MULTIPLIER[companion];
}

export function strategyBadge(age: number | null): string | null {
  if (age === null || Number.isNaN(age)) return null;
  return age >= 30
    ? 'Estratégia 30+ • Foco em Qualificação & Carreira'
    : 'Perfil Jovem Explorador';
}

export interface TimelineFlag {
  tone: 'amber' | 'green' | 'blue' | 'neutral';
  label: string;
  note: string;
}

export function timelineFlag(timeline: StartTimeline | null): TimelineFlag | null {
  switch (timeline) {
    case '3-6-meses':
      return {
        tone: 'amber',
        label: 'JANELA APERTADA',
        note: 'Janela apertada — precisamos agilizar matrícula e visto!',
      };
    case '6-12-meses':
      return { tone: 'green', label: 'JANELA IDEAL', note: 'Janela ideal de planejamento!' };
    case '2027-mais':
      return {
        tone: 'blue',
        label: 'TEMPO ÓTIMO',
        note: 'Tempo ótimo pra reserva financeira e inglês.',
      };
    case 'pesquisando':
      return {
        tone: 'neutral',
        label: 'EM PESQUISA',
        note: 'Sem data fechada — vamos montar o plano pelo seu ritmo.',
      };
    default:
      return null;
  }
}

/**
 * Recomendação automática para quem responde "Ainda não decidi".
 * Ordem de peso: família > 30+ > inglês avançado > janela apertada > padrão lifestyle.
 */
export function recommendCity(
  plan: Pick<StudentFlightPlan, 'age' | 'englishLevel' | 'companion' | 'timeline'>,
): CityRecommendation {
  if (plan.companion === 'familia') {
    return {
      city: 'brisbane',
      reason: 'Família pede custo de vida menor e suporte de acomodação mais próximo — Brisbane é nossa base.',
    };
  }
  if (plan.age !== null && plan.age >= 30) {
    return {
      city: 'brisbane',
      reason: 'Para o perfil 30+, Brisbane combina custo-benefício com colleges que aceitam progressão de curso.',
    };
  }
  if (plan.englishLevel === 'avancado') {
    return {
      city: 'melbourne',
      reason: 'Com inglês avançado você destrava VET e higher ed — Melbourne tem o ecossistema universitário mais denso.',
    };
  }
  if (plan.timeline === '3-6-meses') {
    return {
      city: 'brisbane',
      reason: 'Com janela apertada, Brisbane costuma ter entrada mais rápida em ELICOS e VET.',
    };
  }
  return {
    city: 'gold-coast',
    reason: 'Para começar bem: praia, trabalho em turismo e custo parecido com o de Brisbane.',
  };
}

/**
 * Faixa orientativa de investimento inicial. Devolve `null` enquanto o dossiê
 * não tiver nível de inglês, cidade e estrutura de viagem — o dossiê mostra
 * `AGUARDANDO DADOS...` nesse estado.
 */
export function estimateRange(plan: StudentFlightPlan): Estimate | null {
  const level = plan.englishLevel;
  const city = plan.preferredCity;
  const companion = plan.companion;
  if (!level || !city || !companion) return null;

  const base = BASE_AUD[level];
  const cIndex = CITY_INDEX[city];
  const mult = COMPANION_MULTIPLIER[companion];

  const dependents = companion === 'sozinho' ? 1 : companion === 'casal' ? 2 : 3;
  const visa = VISA_FEE_AUD * dependents;

  const audMin = Math.round((base.min + SETUP_AUD.min * cIndex + visa) * mult);
  const audMax = Math.round((base.max + SETUP_AUD.max * cIndex + visa) * mult);

  return {
    audMin,
    audMax,
    brlMin: Math.round(audMin * FX_BRL_PER_AUD),
    brlMax: Math.round(audMax * FX_BRL_PER_AUD),
    track: suggestTrack(level),
    cityIndex: cIndex,
    companionMultiplier: mult,
  };
}

/** Formatação manual de milhar (sem depender de ICU no runtime de teste). */
export function groupThousands(n: number): string {
  const digits = Math.round(Math.abs(n)).toString();
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatAud(n: number): string {
  return `AUD ${groupThousands(n)}`;
}

export function formatBrl(n: number): string {
  return `R$ ${groupThousands(n)}`;
}

export function formatRange(est: Estimate): string {
  return `${formatAud(est.audMin)} – ${formatAud(est.audMax)} · ${formatBrl(est.brlMin)} – ${formatBrl(est.brlMax)}`;
}

/** Distância de voo e diferença de fuso, usadas no Step 2 e no mapa. */
export const FLIGHT_INFO = {
  /** GRU → BNE em linha reta (~13.980 km, grande círculo). */
  gruToBneKm: 13980,
  bneUtcOffsetHours: 10,
  saoPauloUtcOffsetHours: -3,
};

export function timezoneDeltaLabel(): string {
  const delta = FLIGHT_INFO.bneUtcOffsetHours - FLIGHT_INFO.saoPauloUtcOffsetHours;
  return `+${delta}h em relação a Brasília`;
}

export function cityCostIndex(city: AusCity): number {
  return city === 'indeciso' ? CITY_INDEX.indeciso : CITY_BY_ID[city].costIndex;
}
