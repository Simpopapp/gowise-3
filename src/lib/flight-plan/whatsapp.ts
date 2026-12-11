import type { AusCity, EnglishLevel, Estimate, StartTimeline, StudentFlightPlan, TravelCompanion } from './types';
import { CITY_LABEL } from './cities';
import { formatRange } from './engine';

export const WHATSAPP_NUMBER = '61423944396';

const LEVEL_LABEL: Record<EnglishLevel, string> = {
  basico: 'Básico',
  intermediario: 'Intermediário',
  avancado: 'Avançado',
};

const COMPANION_LABEL: Record<TravelCompanion, string> = {
  sozinho: 'Sozinho(a)',
  casal: 'Casal',
  familia: 'Família',
};

const TIMELINE_LABEL: Record<StartTimeline, string> = {
  '3-6-meses': '3 a 6 meses',
  '6-12-meses': '6 a 12 meses',
  '2027-mais': '2027 ou mais pra frente',
  pesquisando: 'Ainda estou pesquisando datas',
};

export function levelLabel(level: EnglishLevel | null): string {
  return level ? LEVEL_LABEL[level] : '—';
}

export function companionLabel(companion: TravelCompanion | null): string {
  return companion ? COMPANION_LABEL[companion] : '—';
}

export function timelineLabel(timeline: StartTimeline | null): string {
  return timeline ? TIMELINE_LABEL[timeline] : '—';
}

export function cityLabel(city: AusCity | null): string {
  return city ? CITY_LABEL[city] : '—';
}

/**
 * Mensagem exata que chega no WhatsApp do Zé (PRD §9.1).
 * Sete pontos essenciais + contato + estimativa + trilha.
 */
export function buildLeadMessage(
  plan: StudentFlightPlan,
  est: Estimate | null,
  ref: string,
): string {
  const origin = [plan.originCity, plan.originCountry].filter(Boolean).join(', ') || '—';
  const contact = plan.email ? `${plan.whatsapp} | ${plan.email}` : plan.whatsapp;
  const estimateLine = est
    ? `${formatRange(est)} | Trilha: ${est.track}`
    : 'ainda não calculada no site';

  return [
    'Opa Zé! Acabei de montar meu Plano de Voo no site da GoWise 🇦🇺✈️',
    '',
    `• Nome: ${plan.name || '—'}`,
    `• Idade: ${plan.age ?? '—'} anos`,
    `• Onde moro: ${origin}`,
    `• Nível de inglês: ${levelLabel(plan.englishLevel)}`,
    `• Como pretendo ir: ${companionLabel(plan.companion)}`,
    `• Cidade de interesse: ${cityLabel(plan.preferredCity)}`,
    `• Previsão de início: ${timelineLabel(plan.timeline)}`,
    `• Contato: ${contact}`,
    '',
    `Estimativa vista no site: ${estimateLine}`,
    'Quero conversar sobre as melhores opções de curso e próximos passos!',
  ].join('\n');
}

export function buildWaUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Texto para o botão "Copiar resumo" (fallback de popup bloqueado). */
export function buildCopyText(plan: StudentFlightPlan, est: Estimate | null, ref: string): string {
  return `${buildLeadMessage(plan, est, ref)}\n\n(REF #${ref})`;
}
