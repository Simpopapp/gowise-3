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
  perth: 'perth',
  per: 'perth',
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
