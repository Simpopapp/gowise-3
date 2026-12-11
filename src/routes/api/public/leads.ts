import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';

// POST /api/public/leads — este prefixo bypassa a auth do site publicado,
// então o handler se valida sozinho: zod + rate-limit + resposta sem PII (PRD D-07).

export const leadSchema = z.object({
  sessionId: z.string().min(1).max(80),
  name: z.string().min(1).max(60),
  age: z.number().int().min(16).max(99),
  originCity: z.string().min(1).max(80),
  originCountry: z.string().min(1).max(80),
  englishLevel: z.enum(['basico', 'intermediario', 'avancado']),
  companion: z.enum(['sozinho', 'casal', 'familia']),
  preferredCity: z.enum(['sydney', 'melbourne', 'brisbane', 'gold-coast', 'perth', 'indeciso']),
  timeline: z.enum(['3-6-meses', '6-12-meses', '2027-mais', 'pesquisando']),
  whatsapp: z
    .string()
    .min(8)
    .max(32)
    .regex(/^[+\d][\d\s()-]{7,31}$/),
  email: z.string().email().max(160).optional(),
  ref: z.string().min(4).max(24),
  estimatedAudMin: z.number().int().min(0).max(2_000_000),
  estimatedAudMax: z.number().int().min(0).max(2_000_000),
  track: z.string().max(160),
});

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 8;
const buckets = new Map<string, { count: number; ts: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (!bucket || now - bucket.ts > WINDOW_MS) {
    buckets.set(ip, { count: 1, ts: now });
    return false;
  }
  bucket.count += 1;
  return bucket.count > MAX_PER_WINDOW;
}

function newRef(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 4; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)] ?? 'X';
  }
  return `GW-${out}`;
}

export const Route = createFileRoute('/api/public/leads')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const ip =
          request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
          request.headers.get('cf-connecting-ip') ||
          'unknown';

        if (isRateLimited(ip)) {
          return Response.json({ ok: false, error: 'too_many_requests' }, { status: 429 });
        }

        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
        }

        const parsed = leadSchema.safeParse(body);
        if (!parsed.success) {
          return Response.json({ ok: false, error: 'invalid_payload' }, { status: 400 });
        }

        const ref = parsed.data.ref || newRef();

        // Repasse opcional para CRM/webhook: falha nunca bloqueia o usuário.
        const webhook = process.env['LEAD_WEBHOOK_URL'];
        if (webhook) {
          try {
            await fetch(webhook, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ ...parsed.data, source: 'gowise-flagship-site' }),
              signal: AbortSignal.timeout(4000),
            });
          } catch {
            /* webhook indisponível: o lead continua garantido pelo deep link do WhatsApp */
          }
        }

        // Resposta mínima: nenhum dado pessoal é devolvido.
        return Response.json({ ok: true, ref });
      },
    },
  },
});
