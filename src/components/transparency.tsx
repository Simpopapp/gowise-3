import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef } from 'react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useReducedMotion } from '@/lib/motion';

/* Transparência Radical: 7 Erros + FAQ editorial (PRD §7.8). */

const ERRORS: { n: string; title: string; pill: string }[] = [
  {
    n: '01',
    title: 'Escolher cidade só pelo Instagram',
    pill: 'Custo de vida, mercado de trabalho e clima mudam o plano inteiro. Escolha pelo seu objetivo, não pela foto.',
  },
  {
    n: '02',
    title: 'Subestimar comprovação financeira e regras de visto',
    pill: 'O governo australiano pede prova de fundos e de progressão. Sem isso, o visto não avança — independentemente da escola.',
  },
  {
    n: '03',
    title: 'Achar que depois dos 30 não dá mais',
    pill: 'Atendemos muita gente 30+. O que muda é a estratégia: curso com lógica de carreira e documentação bem montada.',
  },
  {
    n: '04',
    title: 'Chegar sem plano de acomodação e TFN/ABN',
    pill: 'Moradia nos primeiros 30 dias e TFN para trabalhar devem ser resolvidos antes do embarque, não na chegada.',
  },
  {
    n: '05',
    title: 'Fechar curso sem olhar carga horária e progressão',
    pill: 'Semanas de aula, nível de entrada e caminho até VET ou higher ed definem se o investimento se sustenta.',
  },
  {
    n: '06',
    title: 'Deixar o visto para a última janela',
    pill: 'Matrícula, COE e visto têm prazos encadeados. Janela apertada exige começar pelo menos 3 a 4 meses antes.',
  },
  {
    n: '07',
    title: 'Confiar em "garantia de visto" de quem não pode garantir',
    pill: 'Quem garante visto antes de analisar seu perfil está vendendo ilusão. A decisão é do departamento de imigração.',
  },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: 'Com quais cursos a GoWise trabalha?',
    a: 'Inglês (ELICOS), cursos técnicos em colleges (VET) e universidades — graduação e pós. A trilha certa depende do seu nível de inglês, da sua idade e do que você quer fazer depois de voltar.',
  },
  {
    q: 'Como funciona a cobrança / assessoria da agência?',
    a: 'A orientação de planejamento e o acompanhamento do processo são a nossa assessoria. Valores de curso e taxas de escola são cobrados pela própria instituição; a GoWise apresenta tudo aberto, sem taxa escondida.',
  },
  {
    q: 'Posso trabalhar enquanto estudo na Austrália?',
    a: 'O visto de estudante permite trabalho com limite de horas por período. O que você vai conseguir depende do curso, da cidade e do seu nível de inglês — por isso a trilha importa tanto.',
  },
  {
    q: 'Tenho mais de 30 anos, ainda consigo visto de estudante?',
    a: 'Sim, e atendemos vários estudantes nessa faixa. O que muda é a exigência de coerência: o curso precisa fazer sentido com o que você já estudou ou trabalhou, e a documentação precisa provar isso.',
  },
  {
    q: 'Vocês dão suporte depois que eu chego na Austrália?',
    a: 'Sim. Acomodação inicial, TFN/ABN, abertura de conta, adaptação e dúvidas do dia a dia. O Zé está em Brisbane e atende os estudantes que já desembarcaram.',
  },
];

export function Transparency() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  const nudge = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 340, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section id="transparencia" className="border-t border-hairline-dark bg-abyss py-20 sm:py-28">
      <div className="mx-auto w-[min(94vw,1180px)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mono-label text-amber">Transparência radical</p>
            <h2 className="mt-3 max-w-[24ch] font-display text-4xl leading-[1.02] text-on-dark sm:text-5xl">
              Os 7 erros que quase todo mundo comete antes de ir
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Voltar nos erros"
              className="grid size-10 place-items-center rounded-full border border-hairline-dark text-muted-dark transition-colors hover:border-amber/60 hover:text-on-dark"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="Avançar nos erros"
              className="grid size-10 place-items-center rounded-full border border-hairline-dark text-muted-dark transition-colors hover:border-amber/60 hover:text-on-dark"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3"
        >
          {ERRORS.map((e) => (
            <article
              key={e.n}
              className="w-[min(84vw,340px)] shrink-0 snap-start rounded-xl border border-hairline-dark glass-dark p-5"
            >
              <div className="data-mono text-3xl font-bold text-amber">{e.n}</div>
              <h3 className="mt-2 font-display text-xl leading-snug text-on-dark">{e.title}</h3>
              <p className="mt-2.5 text-[0.82rem] leading-relaxed text-muted-dark">{e.pill}</p>              <a
                href="#flight-plan"
                className="mono-label mt-4 inline-block rounded-full border border-hairline-dark px-3 py-1.5 text-muted-dark transition-colors hover:border-amber/60 hover:text-on-dark"
              >
                Tirar dúvida sobre isso no Chat
              </a>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)]">
          <div>
            <p className="mono-label text-amber">Perguntas honestas</p>
            <h3 className="mt-3 font-display text-3xl leading-tight text-on-dark">
              FAQ sem <em className="text-amber">letra miúda</em>
            </h3>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {FAQ.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className={i % 2 === 0 ? 'lg:mr-8' : 'lg:ml-8'}
              >
                <AccordionTrigger className="text-left font-display text-lg text-on-dark hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-dark">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
