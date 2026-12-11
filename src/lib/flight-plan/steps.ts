import type { StudentFlightPlan } from './types';
import { CITY_LABEL } from './cities';
import { strategyBadge } from './engine';

// Etapas do Chat Diagnóstico, mapeadas 1:1 com as 6 perguntas do Zé no WhatsApp
// + abertura + fechamento (PRD §7.6).

export type WidgetKind =
  | 'name'
  | 'age'
  | 'origin'
  | 'english'
  | 'crew'
  | 'city'
  | 'timeline'
  | 'contact';

export interface StepDef {
  id: string;
  widget: WidgetKind;
  label: string;
  /** Falas do Zé ao abrir a etapa. */
  ask: (plan: StudentFlightPlan) => string[];
  /** Mensagem de erro quando a resposta ainda não vale; `null` quando vale. */
  validate: (plan: StudentFlightPlan) => string | null;
  /** Fala de reforço condicional depois de responder. */
  reinforce?: (plan: StudentFlightPlan) => string | null;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const STEPS: StepDef[] = [
  {
    id: 'name',
    widget: 'name',
    label: 'PASSAGEIRO',
    ask: () => [
      'Opaaa, beleza? Aqui é o Zé, direto de Brisbane! 🇦🇺 Vou te ajudar a montar teu planejamento real pra estudar na Austrália.',
      'Pra eu já calcular teus caminhos, cidades e estimativa de custos sem enrolação, como posso te chamar?',
    ],
    validate: (plan) =>
      plan.name.trim().length >= 2 ? null : 'Me conta um nome ou apelido pra eu te chamar assim 🙂',
  },
  {
    id: 'age',
    widget: 'age',
    label: 'PERFIL ETÁRIO',
    ask: (plan) => [`Prazer, ${plan.name.trim() || 'tudo bem'}! Qual é a sua idade atual?`],
    validate: (plan) =>
      plan.age !== null && plan.age >= 16 && plan.age <= 60
        ? null
        : 'Escolhe uma idade entre 16 e 60+ no dial pra eu calcular certo.',
    reinforce: (plan) =>
      plan.age !== null && plan.age >= 30
        ? 'Massa! Muita gente acha que 30+ é tarde, mas atendemos vários estudantes nessa faixa — só exige um planejamento mais estratégico de curso e visto.'
        : null,
  },
  {
    id: 'origin',
    widget: 'origin',
    label: 'ORIGEM',
    ask: () => ['Em que cidade e país você mora atualmente?'],
    validate: (plan) =>
      plan.originCity.trim() && plan.originCountry.trim()
        ? null
        : 'Me diz a cidade e o país onde você mora hoje — isso muda fuso e voo.',
  },
  {
    id: 'english',
    widget: 'english',
    label: 'NÍVEL DE INGLÊS',
    ask: () => ['Como você avalia seu nível de inglês hoje?'],
    validate: (plan) =>
      plan.englishLevel ? null : 'Escolhe uma das três opções — aqui não tem resposta certa.',
  },
  {
    id: 'companion',
    widget: 'crew',
    label: 'ESTRUTURA DA VIAGEM',
    ask: () => ['Você pretende vir sozinho(a) ou acompanhado(a)?'],
    validate: (plan) =>
      plan.companion ? null : 'Me conta se você vem só, em casal ou com família.',
    reinforce: (plan) =>
      plan.companion && plan.companion !== 'sozinho'
        ? 'Boa! Já vou considerar as regras de visto de acompanhante e acomodação no nosso plano.'
        : null,
  },
  {
    id: 'city',
    widget: 'city',
    label: 'DESTINO ALVO',
    ask: (plan) =>
      plan.preselectedFromMap && plan.preferredCity
        ? [
            `Boa escolha! ${CITY_LABEL[plan.preferredCity]} é onde eu moro hoje — clima incrível e ótimo custo-benefício. Só confirma aqui pra eu travar no seu plano.`,
          ]
        : [
            'Já tem alguma cidade favorita na Austrália ou quer que eu te ajude a comparar?',
          ],
    validate: (plan) =>
      plan.preferredCity ? null : 'Escolhe uma cidade ou deixa que eu recomendo com base no que você já me contou.',
  },
  {
    id: 'timeline',
    widget: 'timeline',
    label: 'JANELA DE EMBARQUE',
    ask: () => ['E quando você imagina estar embarcando ou iniciando as aulas?'],
    validate: (plan) =>
      plan.timeline ? null : 'Marca uma janela — mesmo que seja "ainda pesquisando".',
  },
  {
    id: 'contact',
    widget: 'contact',
    label: 'CONTATO',
    ask: (plan) => [
      `Show, ${plan.name.trim() || 'tudo certo'}! Seu Plano de Voo está montado aqui ao lado.`,
      'Deixa seu WhatsApp (e e-mail opcional) pra eu salvar seu dossiê e a gente já continuar direto no WhatsApp com os valores exatos de escolas!',
    ],
    validate: (plan) => {
      const digits = plan.whatsapp.replace(/\D/g, '');
      if (digits.length < 8) return 'Preciso de um WhatsApp com DDI pra continuar contigo.';
      if (plan.email && !EMAIL_RE.test(plan.email)) return 'Esse e-mail parece incompleto — confere aí?';
      return null;
    },
  },
];

export const TOTAL_STEPS = STEPS.length;

export function stepByIndex(index: number): StepDef | undefined {
  return STEPS[index];
}

/** Primeira etapa ainda sem resposta válida; `TOTAL_STEPS` quando o dossiê está completo. */
export function firstIncompleteStep(plan: StudentFlightPlan): number {
  for (let i = 0; i < STEPS.length; i += 1) {
    const step = STEPS[i];
    if (step && step.validate(plan) !== null) return i;
  }
  return STEPS.length;
}

export function isPlanComplete(plan: StudentFlightPlan): boolean {
  return firstIncompleteStep(plan) === TOTAL_STEPS;
}

/** Selo estratégico exibido no dossiê e disparado por `?perfil=30plus`. */
export function dossierBadge(plan: StudentFlightPlan): string | null {
  if (plan.perfil30Plus && (plan.age === null || plan.age < 30)) {
    return 'Estratégia 30+ • Foco em Qualificação & Carreira';
  }
  return strategyBadge(plan.age);
}
