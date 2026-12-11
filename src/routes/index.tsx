import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';

import { FlightPlanProvider, useFlightPlan } from '@/lib/flight-plan/store';
import { parseEntryParams, shouldOpenChat } from '@/lib/flight-plan/entry-params';
import { Preloader } from '@/components/preloader';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Manifesto } from '@/components/manifesto';
import { CityExplorer } from '@/components/city-explorer';
import { ChatStage } from '@/components/chat-stage';
import { Transparency } from '@/components/transparency';
import { Community } from '@/components/community';
import { SiteFooter } from '@/components/site-footer';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'GoWise Education — Monte seu Plano de Voo para a Austrália' },
      {
        name: "description",
        content:
          'Chat diagnóstico com o Zé, direto de Brisbane: curso certo, estimativas educativas e planejamento da chegada. Sydney, Melbourne, Brisbane, Gold Coast e Perth. Desde 2016.',
      },
      { property: 'og:title', content: 'GoWise Education — Plano de Voo para a Austrália' },
      {
        property: 'og:description',
        content:
          'Monte seu plano de intercâmbio na Austrália em 2 minutos com o Zé, consultor em Brisbane. Curso, cidade, visto e estimativa educativa na hora.',
      },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'GoWise Education — Plano de Voo para a Austrália' },
      {
        name: 'twitter:description',
        content:
          'Chat diagnóstico com o Zé em Brisbane: curso certo, custos reais e suporte na chegada.',
      },
    ],
  }),
  component: Index,
});

function ResumeBanner() {
  const { savedPlan, resumeSaved, discardSaved } = useFlightPlan();
  const [dismissed, setDismissed] = useState(false);

  const hasProgress =
    !!savedPlan &&
    (savedPlan.name.trim() !== '' ||
      savedPlan.age !== null ||
      savedPlan.originCity.trim() !== '' ||
      savedPlan.englishLevel !== null);

  if (!hasProgress || dismissed) return null;

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div className="glass-dark flex w-full max-w-lg flex-wrap items-center gap-3 rounded-full border border-amber/40 px-5 py-3 backdrop-blur-md">
        <span className="mono-label flex-1 text-on-dark">
          Continuar seu plano de onde parou?
        </span>
        <button
          type="button"
          onClick={resumeSaved}
          className="rounded-full bg-amber px-4 py-2 text-xs font-bold text-abyss transition-shadow hover:glow-amber"
        >
          Continuar
        </button>
        <button
          type="button"
          onClick={() => {
            discardSaved();
            setDismissed(true);
          }}
          className="rounded-full border border-hairline-dark px-4 py-2 text-xs font-semibold text-muted-dark transition-colors hover:text-on-dark"
        >
          Começar do zero
        </button>
      </div>
    </div>
  );
}

function Experience() {
  const [loading, setLoading] = useState(true);
  const { patch, preselectCity } = useFlightPlan();

  // Pré-contextualização por URL: ?cidade=, ?perfil=30plus, #flight-plan (PRD D-13).
  useEffect(() => {
    const params = parseEntryParams(window.location.search);
    if (params.city) preselectCity(params.city);
    if (params.perfil30Plus) patch({ perfil30Plus: true });
  }, [patch, preselectCity]);

  useEffect(() => {
    if (loading) return;
    if (shouldOpenChat(window.location.hash)) {
      window.setTimeout(() => {
        document
          .getElementById('flight-plan')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [loading]);

  return (
    <>
      <Preloader onDone={() => setLoading(false)} />
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <CityExplorer />
        <ChatStage />
        <Transparency />
        <Community />
      </main>
      <SiteFooter />
      <ResumeBanner />
    </>
  );
}

function Index() {
  return (
    <FlightPlanProvider>
      <Experience />
    </FlightPlanProvider>
  );
}
