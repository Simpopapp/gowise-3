import type { Estimate, StudentFlightPlan } from './types';
import { CITY_LABEL, IATA_LABEL } from './cities';
import { formatAud, formatBrl } from './engine';
import { levelLabel } from './whatsapp';
import { dossierBadge } from './steps';

// Boarding pass exportável desenhado em Canvas 2D (PRD D-09) — sem html2canvas/jspdf.

const W = 1600;
const H = 1000;

const AMBER = '#F7941D';
const AMBER_GLOW = '#FFB347';
const ABYSS = '#071318';
const SLATE = '#0E242D';
const TEXT = '#F4F1EA';
const MUTED = '#94A8B0';

function hairline(ctx: CanvasRenderingContext2D, x: number, y: number, w: number) {
  ctx.strokeStyle = 'rgba(244, 241, 234, 0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.stroke();
}

function field(
  ctx: CanvasRenderingContext2D,
  label: string,
  value: string,
  x: number,
  y: number,
  w = 420,
) {
  ctx.fillStyle = MUTED;
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText(label.toUpperCase(), x, y);
  ctx.fillStyle = TEXT;
  ctx.font = '600 34px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(value || '—', x, y + 44, w);
}

function chevron(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color = AMBER) {
  ctx.strokeStyle = color;
  ctx.lineWidth = size * 0.16;
  ctx.lineCap = 'square';
  ctx.beginPath();
  ctx.moveTo(x, y + size);
  ctx.lineTo(x + size, y);
  ctx.lineTo(x + size * 2, y + size);
  ctx.stroke();
}

export function drawBoardingPass(
  ctx: CanvasRenderingContext2D,
  plan: StudentFlightPlan,
  est: Estimate | null,
  ref: string,
) {
  ctx.clearRect(0, 0, W, H);

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, ABYSS);
  bg.addColorStop(1, SLATE);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(247, 148, 29, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, W - 56, H - 56);

  chevron(ctx, 72, 88, 26);
  ctx.fillStyle = TEXT;
  ctx.font = '700 30px "JetBrains Mono", monospace';
  ctx.fillText('GOWISE EDUCATION', 148, 118);
  ctx.fillStyle = MUTED;
  ctx.font = '400 20px "JetBrains Mono", monospace';
  ctx.fillText('FLIGHT PLAN · BRISBANE QLD', 148, 150);

  ctx.fillStyle = AMBER;
  ctx.font = '700 64px "Instrument Serif", serif';
  ctx.fillText('Plano de Voo', 72, 268);

  hairline(ctx, 72, 312, W - 144);

  field(ctx, 'Passageiro', plan.name, 72, 372);
  field(ctx, 'Origem', [plan.originCity, plan.originCountry].filter(Boolean).join(', '), 540, 372, 460);
  field(ctx, 'Idade', plan.age === null ? '—' : `${plan.age} anos`, 1060, 372);

  field(ctx, 'Nível de inglês', levelLabel(plan.englishLevel), 72, 488);
  field(
    ctx,
    'Estrutura',
    plan.companion === 'sozinho' ? 'Individual' : plan.companion === 'casal' ? 'Casal' : plan.companion === 'familia' ? 'Família' : '—',
    540,
    488,
  );
  field(
    ctx,
    'Destino',
    plan.preferredCity ? `${CITY_LABEL[plan.preferredCity]} · ${IATA_LABEL[plan.preferredCity]}` : '—',
    1060,
    488,
  );

  field(
    ctx,
    'Janela de embarque',
    plan.timeline === '3-6-meses'
      ? '3 a 6 meses'
      : plan.timeline === '6-12-meses'
        ? '6 a 12 meses'
        : plan.timeline === '2027-mais'
          ? '2027 ou mais'
          : plan.timeline === 'pesquisando'
            ? 'Pesquisando'
            : '—',
    72,
    604,
  );

  const badge = dossierBadge(plan);
  if (badge) {
    ctx.fillStyle = 'rgba(30, 107, 82, 0.22)';
    ctx.fillRect(540, 560, 640, 62);
    ctx.fillStyle = AMBER_GLOW;
    ctx.font = '500 22px "JetBrains Mono", monospace';
    ctx.fillText(badge.toUpperCase(), 562, 600, 600);
  }

  hairline(ctx, 72, 672, W - 144);

  ctx.fillStyle = MUTED;
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText('INVESTIMENTO INICIAL ESTIMADO', 72, 716);

  if (est) {
    ctx.fillStyle = TEXT;
    ctx.font = '700 52px "JetBrains Mono", monospace';
    ctx.fillText(`${formatAud(est.audMin)} – ${formatAud(est.audMax)}`, 72, 782);
    ctx.fillStyle = AMBER;
    ctx.font = '500 28px "JetBrains Mono", monospace';
    ctx.fillText(`${formatBrl(est.brlMin)} – ${formatBrl(est.brlMax)}`, 72, 828);
    ctx.fillStyle = MUTED;
    ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(est.track, 72, 872, 900);
  } else {
    ctx.fillStyle = MUTED;
    ctx.font = '500 30px "JetBrains Mono", monospace';
    ctx.fillText('AGUARDANDO DADOS...', 72, 782);
  }

  // Carimbo
  ctx.save();
  ctx.translate(W - 360, 790);
  ctx.rotate(-0.06);
  ctx.strokeStyle = AMBER;
  ctx.lineWidth = 4;
  ctx.strokeRect(-16, -60, 330, 110);
  ctx.fillStyle = AMBER;
  ctx.font = '700 26px "JetBrains Mono", monospace';
  ctx.fillText('FLIGHT PLAN', 8, -18);
  ctx.fillText('READY', 8, 16);
  ctx.fillStyle = AMBER_GLOW;
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.fillText(`REF #${ref}`, 8, 42);
  ctx.restore();

  ctx.fillStyle = MUTED;
  ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'Estimativa educativa. Valores exatos dependem de promoções vigentes dos colleges e câmbio do dia.',
    72,
    940,
    1100,
  );
  ctx.fillText('gowiseeducation.com · +61 423 944 396', W - 470, 940, 400);
}

/** Gera o PNG do boarding pass; chamável apenas no cliente. */
export function renderBoardingPassPng(
  plan: StudentFlightPlan,
  est: Estimate | null,
  ref: string,
): string {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  drawBoardingPass(ctx, plan, est, ref);
  return canvas.toDataURL('image/png');
}

export const BOARDING_PASS_SIZE = { width: W, height: H };
