import { describe, expect, it } from 'vitest';

import {
  BASE_AUD,
  estimateRange,
  formatRange,
  groupThousands,
  recommendCity,
  strategyBadge,
  suggestTrack,
  timelineFlag,
} from '@/lib/flight-plan/engine';
import { buildLeadMessage, buildWaUrl } from '@/lib/flight-plan/whatsapp';
import { parseEntryParams, shouldOpenChat } from '@/lib/flight-plan/entry-params';
import { firstIncompleteStep, TOTAL_STEPS, dossierBadge } from '@/lib/flight-plan/steps';
import type { StudentFlightPlan } from '@/lib/flight-plan/types';
import { CITIES, CITY_BY_ID, CITY_LABEL, IATA_LABEL } from '@/lib/flight-plan/cities';
import { cityIndex, cityCostIndex } from '@/lib/flight-plan/engine';

const base: StudentFlightPlan = {
  sessionId: 'sess-1',
  name: '',
  age: null,
  originCity: '',
  originCountry: '',
  englishLevel: null,
  companion: null,
  preferredCity: null,
  timeline: null,
  whatsapp: '',
  createdAt: '2026-12-11T03:18:00.000Z',
};

describe('Motor de estimativa (PRD §9)', () => {
  it('includes Perth alongside all four original destinations', () => {
    expect(CITIES.map((city) => city.id)).toEqual(['sydney', 'melbourne', 'brisbane', 'gold-coast', 'perth']);
    expect(CITY_BY_ID.perth.iata).toBe('PER');
    expect(CITY_LABEL.perth).toBe('Perth');
    expect(IATA_LABEL.perth).toBe('PER');
  });

  it('uses the same provisional Perth index in the catalog and estimate', () => {
    expect(cityIndex('perth')).toBe(1.09);
    expect(cityCostIndex('perth')).toBe(1.09);
    expect(CITY_BY_ID.perth.costIndex).toBe(1.09);
    expect(CITY_BY_ID.perth.x).toBe(137.5);
    expect(CITY_BY_ID.perth.y).toBe(534.2);
  });

  it('calculates a finite Perth estimate without changing existing fees', () => {
    const estimate = estimateRange({ ...base, englishLevel: 'basico', companion: 'sozinho', preferredCity: 'perth' });
    expect(estimate).toMatchObject({ audMin: 8252, audMax: 11378, brlMin: 30532, brlMax: 42099, cityIndex: 1.09 });
  });

  it('calcula a faixa de um perfil solo em Brisbane com inglês básico', () => {
    const est = estimateRange({
      ...base,
      englishLevel: 'basico',
      preferredCity: 'brisbane',
      companion: 'sozinho',
    });
    expect(est).not.toBeNull();
    // 3600 + 2800*1.0 + 1600  |  5200 + 4200*1.0 + 1600
    expect(est?.audMin).toBe(8000);
    expect(est?.audMax).toBe(11000);
    expect(est?.brlMin).toBe(29600);
    expect(est?.brlMax).toBe(40700);
    expect(est?.track).toBe('Curso de Inglês (ELICOS) + Planejamento de Progressão');
  });

  it('aplica índice de cidade e multiplicador de família em Melbourne', () => {
    const est = estimateRange({
      ...base,
      englishLevel: 'intermediario',
      preferredCity: 'melbourne',
      companion: 'familia',
    });
    expect(est?.audMin).toBe(30324);
    expect(est?.audMax).toBe(40317);
    expect(est?.brlMin).toBe(112199);
    expect(est?.brlMax).toBe(149173);
    expect(est?.cityIndex).toBe(1.18);
    expect(est?.companionMultiplier).toBe(2.35);
  });

  it('não devolve estimativa enquanto o dossiê estiver incompleto', () => {
    expect(estimateRange(base)).toBeNull();
    expect(estimateRange({ ...base, englishLevel: 'basico' })).toBeNull();
    expect(
      estimateRange({ ...base, englishLevel: 'basico', preferredCity: 'brisbane' }),
    ).toBeNull();
  });

  it('mantém as faixas educativas da tabela do PRD', () => {
    expect(BASE_AUD.basico).toEqual({ min: 3600, max: 5200 });
    expect(BASE_AUD.intermediario).toEqual({ min: 4800, max: 7400 });
    expect(BASE_AUD.avancado).toEqual({ min: 6900, max: 11500 });
  });

  it('sugere a trilha exata por nível de inglês', () => {
    expect(suggestTrack('basico')).toBe(
      'Curso de Inglês (ELICOS) + Planejamento de Progressão',
    );
    expect(suggestTrack('intermediario')).toBe(
      'Inglês Intensivo Curto ou Curso Técnico (VET)',
    );
    expect(suggestTrack('avancado')).toBe(
      'Cursos Técnicos (VET), Graduação ou Pós-Graduação',
    );
  });

  it('marca a estratégia etária na fronteira exata dos 30', () => {
    expect(strategyBadge(29)).toBe('Perfil Jovem Explorador');
    expect(strategyBadge(30)).toBe('Estratégia 30+ • Foco em Qualificação & Carreira');
    expect(strategyBadge(null)).toBeNull();
  });

  it('classifica a janela de embarque com o tom certo', () => {
    expect(timelineFlag('3-6-meses')?.tone).toBe('amber');
    expect(timelineFlag('6-12-meses')?.tone).toBe('green');
    expect(timelineFlag('2027-mais')?.tone).toBe('blue');
    expect(timelineFlag('pesquisando')?.tone).toBe('neutral');
    expect(timelineFlag(null)).toBeNull();
  });

  it('recomenda cidade na ordem de peso definida no PRD', () => {
    expect(recommendCity({ age: 22, englishLevel: 'basico', companion: 'familia', timeline: null }).city).toBe('brisbane');
    expect(recommendCity({ age: 35, englishLevel: 'basico', companion: 'sozinho', timeline: null }).city).toBe('brisbane');
    expect(recommendCity({ age: 22, englishLevel: 'avancado', companion: 'sozinho', timeline: null }).city).toBe('melbourne');
    expect(recommendCity({ age: 22, englishLevel: 'basico', companion: 'sozinho', timeline: '3-6-meses' }).city).toBe('brisbane');
    expect(recommendCity({ age: 22, englishLevel: 'basico', companion: 'sozinho', timeline: '6-12-meses' }).city).toBe('gold-coast');
  });

  it('formata milhar em pt-BR sem depender de ICU', () => {
    expect(groupThousands(8000)).toBe('8.000');
    expect(groupThousands(112199)).toBe('112.199');
    expect(
      formatRange({
        audMin: 8000,
        audMax: 11000,
        brlMin: 29600,
        brlMax: 40700,
        track: 'x',
        cityIndex: 1,
        companionMultiplier: 1,
      }),
    ).toBe('AUD 8.000 – AUD 11.000 · R$ 29.600 – R$ 40.700');
  });
});

describe('Handoff do WhatsApp (PRD §9.1)', () => {
  const plan: StudentFlightPlan = {
    ...base,
    name: 'Marina',
    age: 34,
    originCity: 'Curitiba',
    originCountry: 'Brasil',
    englishLevel: 'intermediario',
    companion: 'casal',
    preferredCity: 'brisbane',
    timeline: '6-12-meses',
    whatsapp: '+55 41 99999-8888',
    email: 'marina@email.com',
  };

  it('monta a mensagem exata com os 7 pontos + contato + estimativa + trilha', () => {
    const est = estimateRange(plan);
    expect(buildLeadMessage(plan, est, 'GW-7K2M')).toBe(
      [
        'Opa Zé! Acabei de montar meu Plano de Voo no site da GoWise 🇦🇺✈️',
        '',
        '• Nome: Marina',
        '• Idade: 34 anos',
        '• Onde moro: Curitiba, Brasil',
        '• Nível de inglês: Intermediário',
        '• Como pretendo ir: Casal',
        '• Cidade de interesse: Brisbane',
        '• Previsão de início: 6 a 12 meses',
        '• Contato: +55 41 99999-8888 | marina@email.com',
        '',
        'Estimativa vista no site: AUD 18.576 – AUD 25.456 · R$ 68.731 – R$ 94.187 | Trilha: Inglês Intensivo Curto ou Curso Técnico (VET)',
        'Quero conversar sobre as melhores opções de curso e próximos passos!',
      ].join('\n'),
    );
  });

  it('gera o deep link oficial do Zé com o texto codificado', () => {
    const url = buildWaUrl('Opa Zé! Teste');
    expect(url).toBe('https://wa.me/61423944396?text=Opa%20Z%C3%A9!%20Teste');
  });

  it('preserves Perth as the chosen destination in the WhatsApp handoff', () => {
    const perthPlan = { ...plan, preferredCity: 'perth' as const };
    const message = buildLeadMessage(perthPlan, estimateRange(perthPlan), 'GW-7K2M');
    expect(message).toContain('• Cidade de interesse: Perth');
    expect(new URL(buildWaUrl(message)).searchParams.get('text')).toContain('• Cidade de interesse: Perth');
  });
});

describe('Entrada contextualizada (PRD D-13)', () => {
  it.each(['?cidade=perth', '?cidade=PER', '?city=perth'])('accepts Perth entry %s', (query) => {
    expect(parseEntryParams(query).city).toBe('perth');
  });
  it('lê cidade e perfil 30+ da query', () => {
    expect(parseEntryParams('?cidade=brisbane')).toMatchObject({ city: 'brisbane', perfil30Plus: false });
    expect(parseEntryParams('?cidade=gold-coast&perfil=30plus')).toMatchObject({
      city: 'gold-coast',
      perfil30Plus: true,
    });
    expect(parseEntryParams('?cidade=atlantis').city).toBeNull();
    expect(parseEntryParams('').city).toBeNull();
  });

  it('reconhece o hash do stage', () => {
    expect(shouldOpenChat('#flight-plan')).toBe(true);
    expect(shouldOpenChat('#cidades')).toBe(false);
  });
});

describe('Etapas do chat', () => {
  it('avança para a primeira etapa sem resposta válida', () => {
    expect(firstIncompleteStep(base)).toBe(0);
    expect(firstIncompleteStep({ ...base, name: 'Marina' })).toBe(1);
    expect(
      firstIncompleteStep({ ...base, name: 'Marina', age: 34, originCity: 'Curitiba', originCountry: 'Brasil' }),
    ).toBe(3);
  });

  it('só considera o dossiê completo na última etapa respondida', () => {
    expect(TOTAL_STEPS).toBe(8);
    expect(
      firstIncompleteStep({
        ...base,
        name: 'Marina',
        age: 34,
        originCity: 'Curitiba',
        originCountry: 'Brasil',
        englishLevel: 'intermediario',
        companion: 'casal',
        preferredCity: 'brisbane',
        timeline: '6-12-meses',
        whatsapp: '+55 41 99999-8888',
      }),
    ).toBe(TOTAL_STEPS);
  });

  it('ativa o selo 30+ vindo da URL mesmo antes da idade', () => {
    expect(dossierBadge({ ...base, perfil30Plus: true })).toBe(
      'Estratégia 30+ • Foco em Qualificação & Carreira',
    );
    expect(dossierBadge({ ...base, age: 22 })).toBe('Perfil Jovem Explorador');
  });
});
