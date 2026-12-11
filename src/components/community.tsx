import { Play } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

/* Prova social leve: thumbnails + modal sob demanda, sem iframe pesado (PRD §7.8). */

const REELS: {
  title: string;
  channel: string;
  handle: string;
  url: string;
  tone: string;
}[] = [
  {
    title: 'Quanto custa morar em Brisbane estudando',
    channel: 'Zé na Austrália',
    handle: '@ze_na_australia',
    url: 'https://www.instagram.com/ze_na_australia',
    tone: 'linear-gradient(150deg, oklch(0.6743 0.1201 216.54 / 0.5), oklch(0.1779 0.0204 226.1))',
  },
  {
    title: 'Intercâmbio depois dos 30: o que muda no plano',
    channel: 'GoWise Education',
    handle: '@gowise.education',
    url: 'https://www.instagram.com/gowise.education',
    tone: 'linear-gradient(150deg, oklch(0.7542 0.1652 62.85 / 0.55), oklch(0.1779 0.0204 226.1))',
  },
  {
    title: 'Como escolher entre ELICOS, VET e universidade',
    channel: 'Thiago Deoti',
    handle: '@deoteras',
    url: 'https://www.instagram.com/deoteras',
    tone: 'linear-gradient(150deg, oklch(0.4744 0.0847 167.15 / 0.5), oklch(0.1779 0.0204 226.1))',
  },
  {
    title: 'Primeiros 30 dias na Austrália: acomodação e TFN',
    channel: 'Zé na Austrália',
    handle: '@ze_na_australia',
    url: 'https://www.instagram.com/ze_na_australia',
    tone: 'linear-gradient(150deg, oklch(0.8208 0.1486 72.1 / 0.45), oklch(0.1779 0.0204 226.1))',
  },
];

export function Community() {
  return (
    <section id="cursos" className="border-t border-hairline-dark bg-sand section-light py-20 sm:py-28">
      <div className="mx-auto w-[min(94vw,1180px)]">
        <p className="mono-label text-muted-light">Conteúdo real, sem embed pesado</p>
        <h2 className="mt-3 max-w-[24ch] font-display text-4xl leading-[1.02] text-on-light sm:text-5xl">
          O que a gente fala <em className="text-amber">antes</em> de você fechar anything
        </h2>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {REELS.map((r) => (
            <Dialog key={r.title}>
              <DialogTrigger className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-hairline-light text-left">
                <div aria-hidden className="absolute inset-0" style={{ backgroundImage: r.tone }} />
                <div aria-hidden className="grain-overlay absolute inset-0 opacity-60" />
                <div className="absolute inset-x-3 top-3">
                  <span className="mono-label rounded-full bg-abyss/55 px-2.5 py-1 text-on-dark">
                    {r.handle}
                  </span>
                </div>
                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                  <span className="text-sm font-semibold leading-snug text-on-dark">
                    {r.title}
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-abyss/60 transition-transform group-hover:scale-110">
                    <Play className="size-3.5 fill-on-dark text-on-dark" />
                  </span>
                </div>
              </DialogTrigger>
              <DialogContent className="border-hairline-dark bg-abyss text-on-dark">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl">{r.title}</DialogTitle>
                  <DialogDescription className="text-muted-dark">
                    {r.channel} · {r.handle}. O conteúdo vive no perfil oficial — abrir lá evita
                    pesar a página com player embutido.
                  </DialogDescription>
                </DialogHeader>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-amber px-5 py-3 text-sm font-bold text-abyss transition-shadow hover:glow-amber"
                >
                  Abrir no {r.handle} ↗
                </a>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
