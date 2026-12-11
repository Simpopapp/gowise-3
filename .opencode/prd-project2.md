# PRD — Inclusão coerente de Perth (project2)

Versão: 1 · Escopo: correção de abrangência do catálogo de destinos.

## Projeto e precedência

1. Este PRD implementa exclusivamente project2.md: avaliar a ausência de Perth e corrigir as superfícies correspondentes.

2. O project1 está concluído e permanece histórico, sem reabrir suas fases.

3. O planejamento vigente é project2; este documento define o como e roadmap-proj2 define a execução.

4. O idioma do produto continua português; a comunicação deste pedido é em inglês.

5. Não usar OpenCode nem monitor; o monitor está temporariamente indisponível.

## F0 — Diagnóstico

1. O planejamento original define explicitamente quatro cidades: Sydney, Melbourne, Brisbane e Gold Coast.

2. O tipo AusCity original também enumera somente essas quatro cidades e indeciso.

3. O PRD original e o código reproduzem essa seleção; não é uma perda isolada de renderização.

4. Não existe justificativa registrada para excluir Perth: tratar como lacuna de abrangência do planejamento, não como falha técnica original.

5. A base e o consultor continuam em Brisbane; incluir Perth não implica operação local ou suporte presencial em Perth.

## F1 — Contrato de destinos

1. Adicionar perth ao tipo AusCity sem remover nenhum valor existente.

2. Adicionar Perth/PER às tabelas de nomes e aeroportos.

3. Adicionar uma ficha completa ao catálogo CITIES com coordenadas no mesmo sistema Mercator.

4. A ficha cobre Inglês (ELICOS), Colleges (VET) e Universidades.

5. Copy: capital da Austrália Ocidental, praias e vida ao ar livre; distância das cidades da costa leste exige planejamento.

6. Não garantir trabalho, salários, entrada em curso, visto nem imigração.

7. Não alegar parcerias específicas ou disponibilidade de matrícula.

8. O custo usa $$ e índice educativo provisório 1.09, sem introduzir preços de escola.

9. O índice é uma hipótese de planejamento, não dado de mercado; declarar isso no painel de Perth.

10. CITY_INDEX deve buscar o índice do catálogo para cada cidade real; indeciso mantém 1.09.

11. Trocar os acessos CITIES[n]! por fichas nomeadas e lookup explicitamente tipado.

12. As coordenadas são obtidas da projeção existente, sem alterar a silhueta Natural Earth.

## F2 — Explorador e mapa

1. Atualizar o título para cinco cidades e manter a hierarquia visual GoWise.

2. Perth precisa aparecer como nó acessível no oeste e como seletor no painel.

3. Atualizar o nome acessível do mapa para mencionar Perth.

4. O nó Perth usa deslocamento para dentro da terra, pois a posição geográfica é costeira.

5. A legenda PER deve ficar legível sem sobrepor a costa ou o arco existente.

6. O arco GRU→BNE continua a representar a base GoWise, não um itinerário para cada destino.

7. Adicionar a identificação do Oceano Índico e manter o Pacífico identificado no leste.

8. Perth selecionada atualiza nome, aeroporto, custo, headline, vibe e detalhe.

9. Cada trilha apresenta conteúdo específico de Perth.

10. O CTA deve pré-selecionar Perth e rolar para o Plano de Voo.

11. Os seletores e CTAs alterados usam Button com classes semânticas que preservam a aparência.

12. Não adicionar fotos externas nem inventar retratos; o mapa existente é o recurso visual deste recorte.

## F3 — Plano de Voo e entrega

1. O widget de cidade já itera CITIES: verificar a nova opção sem duplicar listas.

2. Não mudar a recomendação automática de indecisos; não há nova regra de perfil para recomendar Perth.

3. URLs ?cidade=perth, ?cidade=PER e ?city=perth devem aceitar o destino.

4. Entrada desconhecida continua null, sem coerção para Perth.

5. O dossiê, resumo e WhatsApp já usam os contratos compartilhados: verificar a propagação.

6. A estimativa de Perth solo/básico deve produzir AUD 8252–11378 com o índice provisório 1.09.

7. A conversão existente produz BRL 30532–42099; não mudar câmbio, visto ou multiplicadores.

8. A validação existente de leads deve aceitar perth como valor do enum.

9. Não criar armazenamento, integrações novas ou serviço de envio.

10. Não mudar a resposta mínima do endpoint nem retornar dados pessoais.

11. Não enviar dados de teste ao webhook real: verificar endpoint com payload inválido que distingue rejeição por cidade.

12. Metadados do index e root devem mencionar Perth onde enumeram destinos.

13. O título único e demais campos head existentes permanecem específicos da GoWise.

## F4 — Qualidade e aceite

1. Adicionar teste de catálogo com os cinco IDs e lookup Perth/PER.

2. Adicionar teste que mantém o índice de Perth consistente entre catálogo e motor.

3. Adicionar teste de estimativa Perth com valores concretos e finitos.

4. Adicionar testes dos aliases perth/PER e do parâmetro city.

5. Adicionar teste WhatsApp que mantém a cidade escolhida como Perth.

6. Executar todos os testes existentes com até dois workers.

7. Executar o fluxo real de formulário em sessão nova com Perth, sem apenas injetar plano completo.

8. Verificar o CTA do explorador e o destino no dossiê.

9. Verificar as três trilhas no painel de Perth.

10. Verificar a mensagem final do WhatsApp com Perth e a faixa calculada.

11. Verificar entrada contextualizada em nova sessão.

12. Verificar mapa e painel em desktop e mobile 390×844.

13. Verificar ausência de overflow horizontal.

14. Capturar screenshots em /tmp/browser e inspecioná-las.

15. Ler o sinal atual de build-errors antes de encerrar.

16. Marcar gates somente depois de verificações efetivas.

17. Não deixar watcher nem trabalho persistente em background.

18. Não ativar próximo project3 implicitamente dentro deste pedido.

## Limites e riscos

1. Fotos reais de Thiago/Zé e vídeo do Zé permanecem dependências de conteúdo do project1.

2. O LEAD_WEBHOOK_URL não é suprido por este recorte e não será inventado.

3. O resumo e o WhatsApp continuam utilizáveis sem webhook.

4. Não alterar os outros destinos, regras etárias ou prazos.

5. Não transformar presença de Perth no mapa em promessa de atendimento em solo australiano ocidental.

6. O índice provisório requer confirmação comercial futura, mas não bloqueia a seleção de destino.

7. A distância geográfica não constitui garantia de rota aérea direta.

8. A aprovação de visto depende das autoridades; nenhuma trilha pode sugerir garantia.

9. Não criar novas rotas de conteúdo para cidades, pois a experiência atual é um explorador dentro de /.

## Decisões técnicas

1. D2-01: catálogo único de fichas alimenta UI e índices; evita divergência entre painel e estimativa.

2. D2-02: preservar recomendações originais; sem regra nova inventada de recomendação.

3. D2-03: adicionar Perth ao enum existente de leads sem refatorar infraestrutura.

4. D2-04: reutilizar projeção Mercator derivada dos pontos originais; mantém consistência da silhueta.

5. D2-05: contratos históricos abaixo são referência baseline e não o resultado final esperado.

6. D2-06: usar Button nas interações modificadas; mantém conformidade sem reescrever o restante do app.

## Evidências previstas

1. Catálogo: teste confirma exatamente cinco cidades reais.

2. Motor: teste confirma índice provisório e faixa Perth.

3. Entrada: teste confirma aliases e preservação dos inválidos.

4. Handoff: teste confirma Perth no texto e deep link.

5. Explorador: navegador confirma painel e seleção no plano.

6. Formulário: navegador confirma conclusão desde nome até contato.

7. Mobile: navegador confirma layout, seleção e dossiê.

8. Endpoint: payload Perth validado sem invocar entrega real.

9. Build: log atual sem erros.

10. Entrega: roadmap atualizado e mudanças salvas em commit.

## Contratos baseline auditados

Os trechos abaixo documentam o comportamento existente que deve ser preservado, exceto nas alterações explícitas acima.
Não são uma cópia do planejamento: são evidências do código auditado para o projeto vigente.

### src/lib/flight-plan/types.ts

```typescript
// Contrato de dados do Plano de Voo (PRD §8.1). Fonte única de tipos do funnel.

export type EnglishLevel = 'basico' | 'intermediario' | 'avancado';
export type TravelCompanion = 'sozinho' | 'casal' | 'familia';
export type AusCity = 'sydney' | 'melbourne' | 'brisbane' | 'gold-coast' | 'indeciso';
export type StartTimeline = '3-6-meses' | '6-12-meses' | '2027-mais' | 'pesquisando';

export interface StudentFlightPlan {
  sessionId: string;
  name: string;
  age: number | null;
  originCity: string;
  originCountry: string;
  englishLevel: EnglishLevel | null;
  companion: TravelCompanion | null;
  preferredCity: AusCity | null;
  timeline: StartTimeline | null;
  whatsapp: string;
  email?: string;
  preselectedFromMap?: boolean;
  perfil30Plus?: boolean;
  createdAt: string;
}

export interface Estimate {
  audMin: number;
  audMax: number;
  brlMin: number;
  brlMax: number;
  track: string;
  cityIndex: number;
  companionMultiplier: number;
}

export interface CityRecommendation {
  city: Exclude<AusCity, 'indeciso'>;
  reason: string;
}

export interface LeadPayload {
  sessionId: string;
  name: string;
  age: number;
  originCity: string;
  originCountry: string;
  englishLevel: EnglishLevel;
  companion: TravelCompanion;
  preferredCity: AusCity;
  timeline: StartTimeline;
  whatsapp: string;
  email?: string;
  ref: string;
  estimatedAudMin: number;
  estimatedAudMax: number;
  track: string;
}

export const EMPTY_PLAN: StudentFlightPlan = {
  sessionId: '',
  name: '',
  age: null,
  originCity: '',
  originCountry: '',
  englishLevel: null,
  companion: null,
  preferredCity: null,
  timeline: null,
  whatsapp: '',
  createdAt: '',
};
```

### src/lib/flight-plan/cities.ts

```typescript
import type { AusCity } from './types';

// Conteúdo tático por cidade (copys do planejamento, PRD D-14).
// `x`/`y` são coordenadas dentro do viewBox 0 0 1000 900 do mapa SVG (PRD D-05).

export interface CityInfo {
  id: Exclude<AusCity, 'indeciso'>;
  name: string;
  iata: string;
  cost: '$' | '$$' | '$$$';
  headline: string;
  vibe: string;
  detail: string;
  costIndex: number;
  x: number;
  y: number;
  elicos: string;
  vet: string;
  higherEd: string;
}

export const CITIES: CityInfo[] = [
  {
    id: 'sydney',
    name: 'Sydney',
    iata: 'SYD',
    cost: '$$$',
    headline: 'Carreira & Escala Global',
    vibe: 'Vibe cosmopolita, maior mercado corporativo do país',
    detail:
      'A cidade mais internacional da Austrália: escritório, networking e mercado de trabalho grande — e o custo de vida mais elevado. Faz sentido quando a meta é carreira e você já chega com inglês operacional.',
    costIndex: 1.18,
    x: 865.8,
    y: 581.3,
    elicos: 'Inglês geral ou acadêmico com progressão para VET na própria cidade.',
    vet: 'Colleges com foco em business, gestão e TI — demanda alta, vagas disputadas.',
    higherEd: 'Universidades de nome forte; exige IELTS/PTE mais alto e comprovação financeira maior.',
  },
  {
    id: 'melbourne',
    name: 'Melbourne',
    iata: 'MEL',
    cost: '$$$',
    headline: 'Cultura, Café & Vida Universitária',
    vibe: 'Criativa, multicultural, excelente educação superior',
    detail:
      'Melbourne é a capital cultural: café, arte, design e um ecossistema universitário denso. Clima mais frio e imprevisível que o norte — quem vai pelo campus e pela cena criativa se adapta bem.',
    costIndex: 1.18,
    x: 737.1,
    y: 681.6,
    elicos: 'ELICOS com caminho para foundation ou diploma em institutos ligados à universidade.',
    vet: 'Muita oferta em design, hospitalidade, saúde e engenharia.',
    higherEd: 'Forte em graduação e pós; o custo de moradia pesa mais que em Brisbane.',
  },
  {
    id: 'brisbane',
    name: 'Brisbane',
    iata: 'BNE',
    cost: '$$',
    headline: 'Base GoWise • Clima & Equilíbrio',
    vibe: 'Solar o ano todo, comunidade em forte crescimento',
    detail:
      'É onde a GoWise opera e onde o Zé vive. Sol praticamente o ano inteiro, ritmo mais humano, custo-benefício melhor que Sydney e Melbourne e uma comunidade brasileira crescendo rápido. Ótimo ponto de partida para quem quer estudar com tranquilidade e trabalhar.',
    costIndex: 1.0,
    x: 903.2,
    y: 427.9,
    elicos: 'ELICOS com turmas menores e progressão rápida para VET.',
    vet: 'Colleges com bom custo por semana de aula e boa inserção em trabalho part-time.',
    higherEd: 'Universidades sólidas com exigências de entrada um pouco mais acessíveis.',
  },
  {
    id: 'gold-coast',
    name: 'Gold Coast',
    iata: 'OOL',
    cost: '$$',
    headline: 'Praia, Lifestyle & Inglês/VET',
    vibe: 'Estudo à beira-mar, rotina ao ar livre vibrante',
    detail:
      'A 1 hora de Brisbane: praia na saída da aula, turismo forte (o que abre vagas de trabalho) e custo parecido com o de Brisbane. Boa escolha para quem precisa de qualidade de vida para manter o ritmo dos estudos.',
    costIndex: 1.0,
    x: 910.9,
    y: 440.6,
    elicos: 'Inglês geral com foco em conversação e hospitalidade.',
    vet: 'Forte em hospitality, eventos, tourism e negócios.',
    higherEd: 'Campus de universidades grandes com foco em tourism e business.',
  },
];

export const CITY_BY_ID: Record<Exclude<AusCity, 'indeciso'>, CityInfo> = {
  sydney: CITIES[0]!,
  melbourne: CITIES[1]!,
  brisbane: CITIES[2]!,
  'gold-coast': CITIES[3]!,
};

export const CITY_LABEL: Record<AusCity, string> = {
  sydney: 'Sydney',
  melbourne: 'Melbourne',
  brisbane: 'Brisbane',
  'gold-coast': 'Gold Coast',
  indeciso: 'Ainda não decidi',
};

export const IATA_LABEL: Record<AusCity, string> = {
  sydney: 'SYD',
  melbourne: 'MEL',
  brisbane: 'BNE',
  'gold-coast': 'OOL',
  indeciso: '—',
};
```

### src/lib/flight-plan/engine.ts

```typescript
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
  brisbane: 1.0,
  'gold-coast': 1.0,
  sydney: 1.18,
  melbourne: 1.18,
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
```

### src/lib/flight-plan/entry-params.ts

```typescript
import type { AusCity } from './types';

// Pré-contextualização por URL (PRD D-13):
//   /?cidade=brisbane#flight-plan   → cidade pré-selecionada
//   /?perfil=30plus                 → selo estratégico 30+ ativo

const CITY_ALIASES: Record<string, AusCity> = {
  sydney: 'sydney',
  syd: 'sydney',
  melbourne: 'melbourne',
  mel: 'melbourne',
  brisbane: 'brisbane',
  bne: 'brisbane',
  'gold-coast': 'gold-coast',
  goldcoast: 'gold-coast',
  ool: 'gold-coast',
};

export interface EntryParams {
  city: AusCity | null;
  perfil30Plus: boolean;
  openChat: boolean;
}

export function parseEntryParams(search: string): EntryParams {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);

  const rawCity = (params.get('cidade') ?? params.get('city') ?? '').trim().toLowerCase();
  const city = rawCity ? (CITY_ALIASES[rawCity] ?? null) : null;

  const rawPerfil = (params.get('perfil') ?? params.get('profile') ?? '').trim().toLowerCase();
  const perfil30Plus = rawPerfil === '30plus' || rawPerfil === '30+';

  return { city, perfil30Plus, openChat: false };
}

/** Aceita busca ou hash; `#flight-plan` pede para abrir o stage ao montar. */
export function shouldOpenChat(hash: string): boolean {
  return hash.replace('#', '').trim().toLowerCase() === 'flight-plan';
}
```

