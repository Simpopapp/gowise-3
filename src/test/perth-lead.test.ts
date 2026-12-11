import { describe, expect, it } from 'vitest';
import { leadSchema } from '@/routes/api/public/leads';

const lead = {
  sessionId: 'perth-test',
  name: 'Test Student',
  age: 24,
  originCity: 'Curitiba',
  originCountry: 'Brasil',
  englishLevel: 'basico',
  companion: 'sozinho',
  preferredCity: 'perth',
  timeline: '6-12-meses',
  whatsapp: '+5511999998888',
  ref: 'GW-TEST',
  estimatedAudMin: 8252,
  estimatedAudMax: 11378,
  track: 'ELICOS',
};

describe('Perth lead validation', () => {
  it('accepts Perth in the exact schema used by the lead endpoint', () => {
    const result = leadSchema.safeParse(lead);
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.preferredCity).toBe('perth');
    expect(result.data.estimatedAudMin).toBe(8252);
  });

  it('continues rejecting destinations outside the catalog', () => {
    expect(leadSchema.safeParse({ ...lead, preferredCity: 'atlantis' }).success).toBe(false);
  });
});