import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Download, MessageCircle } from 'lucide-react';

import { useFlightPlan } from '@/lib/flight-plan/store';
import { buildCopyText, buildLeadMessage, buildWaUrl } from '@/lib/flight-plan/whatsapp';
import { renderBoardingPassPng } from '@/lib/flight-plan/boarding-pass';
import { useReducedMotion } from '@/lib/motion';

/* Estado "Ready for Takeoff": carimbo, handoff WhatsApp, export e fallback (PRD §7.7). */

export function Handoff() {
  const { plan, estimate, ready, ref, markReady } = useFlightPlan();
  const reduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState<'idle' | 'saving' | 'saved' | 'failed'>('idle');
  const started = useRef(false);

  const finalRef = useMemo(() => {
    if (ready && ref) return ref;
    return ref || 'GW-0000';
  }, [ready, ref]);

  // Ao completar o Step 7: carimba o dossiê e dispara o salvamento em background.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const current = markReady();
    setSent('saving');
    const payload = {
      sessionId: plan.sessionId,
      name: plan.name,
      age: plan.age ?? 0,
      originCity: plan.originCity,
      originCountry: plan.originCountry,
      englishLevel: plan.englishLevel ?? 'basico',
      companion: plan.companion ?? 'sozinho',
      preferredCity: plan.preferredCity ?? 'indeciso',
      timeline: plan.timeline ?? 'pesquisando',
      whatsapp: plan.whatsapp,
      ...(plan.email ? { email: plan.email } : {}),
      ref: current,
      estimatedAudMin: estimate?.audMin ?? 0,
      estimatedAudMax: estimate?.audMax ?? 0,
      track: estimate?.track ?? '',
    };

    fetch('/api/public/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('lead save failed'))))
      .then(() => setSent('saved'))
      .catch(() => setSent('failed'));
  }, [plan, estimate, markReady, ready, ref]);

  const message = buildLeadMessage(plan, estimate, finalRef);
  const waUrl = buildWaUrl(message);

  const download = () => {
    const dataUrl = renderBoardingPassPng(plan, estimate, finalRef);
    if (!dataUrl) return;
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `gowise-flight-plan-${finalRef}.png`;
    a.click();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(buildCopyText(plan, estimate, finalRef));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mx-5 mb-5 rounded-xl border border-amber/40 bg-slate-teal/70 p-4 backdrop-blur-sm sm:mx-7"
    >
      <div className="mono-label text-amber">READY FOR TAKEOFF</div>
      <h3 className="mt-1 font-display text-2xl text-on-dark">
        Seu Plano de Voo está pronto, {plan.name || 'tudo certo'}.
      </h3>

      <pre className="mt-3 max-h-28 overflow-y-auto whitespace-pre-wrap rounded-lg border border-hairline-dark bg-abyss/60 p-3 font-mono text-[0.7rem] leading-relaxed text-muted-dark">
        {message}
      </pre>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex w-full items-center justify-center gap-2.5 rounded-full bg-eucalyptus px-6 py-3.5 text-sm font-bold text-on-dark transition-shadow hover:glow-amber"
      >
        <MessageCircle className="size-4" />
        Enviar meu Plano para o Zé no WhatsApp ↗
      </a>

      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={download}
          className="inline-flex items-center gap-2 rounded-full border border-hairline-dark px-4 py-2.5 text-xs font-semibold text-on-dark transition-colors hover:border-amber/60"
        >
          <Download className="size-3.5" />
          Baixar Resumo em Imagem
        </button>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 rounded-full border border-hairline-dark px-4 py-2.5 text-xs font-semibold text-on-dark transition-colors hover:border-amber/60"
        >
          {copied ? <Check className="size-3.5 text-eucalyptus" /> : <Copy className="size-3.5" />}
          {copied ? 'Copiado!' : 'Copiar resumo para o WhatsApp'}
        </button>
        <span className="mono-label ml-auto text-muted-dark/70">
          {sent === 'saving' ? 'salvando dossiê…' : sent === 'saved' ? 'dossiê salvo' : sent === 'failed' ? 'salvamento offline' : ''}
        </span>
      </div>

      <p className="mt-2.5 text-[0.7rem] leading-snug text-muted-dark/80">
        Se o WhatsApp não abrir (bloqueio de popup), use "Copiar resumo" e cole na conversa
        com o Zé: +61 423 944 396.
      </p>
    </motion.div>
  );
}
