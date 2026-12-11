// Contrato de dados do Plano de Voo (PRD §8.1). Fonte única de tipos do funnel.

export type EnglishLevel = 'basico' | 'intermediario' | 'avancado';
export type TravelCompanion = 'sozinho' | 'casal' | 'familia';
export type AusCity = 'sydney' | 'melbourne' | 'brisbane' | 'gold-coast' | 'perth' | 'indeciso';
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
