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
