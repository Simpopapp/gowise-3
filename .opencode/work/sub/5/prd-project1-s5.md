# prd-project1-s5 — COMO (recorte F7)
Arquivos que você DONA:
  src/components/transparency.tsx  src/components/community.tsx  src/components/site-footer.tsx

## transparency.tsx — `export function Transparency()`
- Marquee/stack horizontal dos "7 Erros Que Quase Todo Mundo Comete Antes de Ir Pra
  Austrália". Use estes 7 (4 do planejamento + 3 no mesmo tom):
  1 Escolher cidade só pelo Instagram
  2 Subestimar comprovação financeira e regras de visto
  3 Achar que depois dos 30 não dá mais
  4 Chegar sem plano de acomodação e TFN/ABN
  5 Fechar curso sem olhar a carga horária e a progressão
  6 Deixar o visto para a última janela
  7 Confiar em "garantia de visto" de quem não pode garantir
  Cada card: número em mono, título em display, pílula objetiva de orientação e o
  micro-link `Tirar dúvida sobre isso no Chat` (âncora #flight-plan).
- Marquee com scroll manual (arraste/scroll-x) + botões de seta; sem autoplay infinito
  quando reduced motion.
- FAQ editorial em acordeão assimétrico (use @/components/ui/accordion) com as 5 perguntas:
  cursos atendidos, cobrança/assessoria, trabalhar enquanto estuda, visto 30+,
  suporte pós-chegada. Respostas honestas, sem promessa.

## community.tsx — `export function Community()`
- Grid editorial estilo cinema com 4 cartões de conteúdo (YouTube/Instagram da marca).
- Thumbnail em gradiente/grain + play discretos; clique abre modal leve (Dialog) com o
  link externo real. NENHUM iframe pesado.
- Perfis reais: @gowise.education, @ze_na_australia, @deoteras.

## site-footer.tsx — `export function SiteFooter()`
- Tipografia massiva `GO WISE.` de borda a borda com chevron reagindo ao hover.
- Relógios em tempo real: `BRISBANE (HQ)` e `SÃO PAULO` (useClock de @/lib/clocks).
- Contatos: WhatsApp `+61 423 944 396` (wa.me/61423944396), e-mail
  **info@gowiseeducation.com** (o e-mail com "educstion" NÃO pode aparecer), redes acima.
- Linha final discreta: "Estimativas do site são educativas e não configuram oferta."

## Restrições
Sem dependência nova, sem iframe, sem cor crua. PT-BR.
