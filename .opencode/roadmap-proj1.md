# Roadmap — GoWise Education Flagship Experience (project1)
**Pilar 3 de 3.** Ordem de dependência. Fase só se fecha com a linha de Gates verde.
Precedência: escopo = planejamento > PRD > roadmap · no "como", o PRD manda.
Stack real: TanStack Start v1 (PRD D-01). Nunca `oc` para tarefas do remix.

## F0 — Fundação: design system + contratos compartilhados
- [x] Tokens oklch da paleta GoWise em `src/styles.css` (`:root` + `@theme inline`) e fontes via `<link>` em `__root.tsx` (PRD D-02/D-03)
- [x] `src/lib/motion.ts` (EASE_MASTER, SPRING_CARD, useReducedMotion, useHydrated) + `src/lib/clocks.ts`
- [x] Camada de contrato `src/lib/flight-plan/`: `types.ts`, `cities.ts`, `steps.ts`, `engine.ts`, `whatsapp.ts`, `entry-params.ts`, `store.tsx`, `boarding-pass.ts`
- [x] Testes das regras do produto (motor, trilha, badge 30+, mensagem WhatsApp, parsing de URL)
- Gates: vitest verde (17/17) | build-errors.log limpo | tokens aplicam em `/` sem cor crua

## F1 — Shell: preloader, header, marca
- [x] `brand.tsx` com logo GoWise em SVG (chevron ascendente)
- [x] `preloader.tsx` — arco GRU→BNE, contador 00→100%, clip-path curtain, máx 1.2s
- [x] `header.tsx` — glass pill, relógio Brisbane real, âncoras, CTA magnético
- Gates: preloader sai do DOM ao concluir | relógio mostra hora real de Brisbane | sem erro de console

## F2 — Hero "Pacific Horizon"
- [x] Shader WebGL2 cru (ondas topográficas + mouse) com pausa por viewport e fallback CSS (PRD D-04)
- [x] H1/sub/micro-bar de autoridade + CTA duplo (magnético + ghost) + máscara de cityscape
- Gates: 60fps no scroll | fallback sem WebGL | H1 presente no SSR | `prefers-reduced-motion` sem loop

## F3 — Manifesto (Thiago + Zé)
- [x] Seção `sand` com pin suave, bloco do fundador (citação real + selos) e bloco do Zé (loop 9:16 + nota de outros países)
- [x] Slots de retrato rotulados para foto real do cliente (PRD D-11) + cityscapes gerados
- Gates: nenhuma biografia inventada | nenhum retrato fabricado | contraste 4.5:1 na leitura

## F4 — Explorador da Austrália
- [x] Mapa SVG com 4 nós + arco GRU→BNE animado (PRD D-05) — silhueta real projetada de Natural Earth 110m
- [x] Painel tático por cidade + tabs ELICOS/VET/Higher Ed + CTA "Pré-selecionar no meu Plano"
- Gates: trocar cidade atualiza painel e mapa | CTA pré-preenche o dossiê e rola ao chat

## F5 — Chat Diagnóstico (obra-prima)
- [x] Split-stage `#flight-plan` com `dialogue.tsx` (stagger, typing 300–550ms, `role="log"`, `aria-live`)
- [x] 8 micro-widgets (S0 nome · S1 dial de idade · S2 origem autocomplete · S3 inglês · S4 crew · S5 cidade · S6 timeline · S7 contato) com colapso em bolha e edição retroativa
- [x] `dossier.tsx` com `layoutId`, rolling numbers e `AGUARDANDO DADOS...` → preenchimento ao vivo
- [x] `mobile-dossier.tsx` em bottom sheet (`vaul`) para `<1024px`
- Gates: S0→S7 completo no browser | editar resposta anterior reabre o widget sem perder o resto | teclado e `aria-live` ok | mobile bottom sheet funcional

## F6 — Ready for Takeoff + handoff
- [x] Carimbo `STATUS: FLIGHT PLAN READY • REF #GW-XXXX`
- [x] `POST /api/public/leads` (zod + rate-limit + repasse opcional por secret) e `whatsapp.ts` com deep link `wa.me/61423944396`
- [x] Cartão de handoff com prévia da mensagem, botão WhatsApp, `Baixar Resumo em Imagem` (Canvas) e `Copiar resumo`
- Gates: mensagem final com os 7 pontos + contato + estimativa + trilha | deep link abre com texto codificado | POST devolve `ref` e falha do webhook não bloqueia o usuário

## F7 — Transparência Radical, comunidade, footer
- [x] 7 Erros em marquee/stack com pílulas de orientação e micro-link "Tirar dúvida no Chat"
- [x] FAQ acordeão assimétrico (5 perguntas) + grid de conteúdo com modal leve (sem iframe pesado)
- [x] `site-footer.tsx` monumental: `GO WISE.`, clocks Brisbane/São Paulo, contatos corrigidos
- Gates: e-mail `info@gowiseeducation.com` presente e o errado ausente | links das redes corretos | nenhum embed pesado

## F8 — QA nível Awwwards
- [x] Pré-contextualização `?cidade=`, `?perfil=30plus`, `#flight-plan` (PRD D-13)
- [x] Retomada por `sessionStorage` com banner + fallback de popup bloqueado
- [x] Budget de bundle e CLS conferidos (PRD D-16) + SEO `head()` por rota (PRD D-19)
- [x] Passe de teclado, `prefers-reduced-motion`, mobile 390×844, revisão de tom das copys
- Gates: fluxo ponta a ponta no browser verde | vitest verde | budget e CLS dentro | placeholder ausente de `/`

---
**Próximo remix:** F0–F8 verdes. Pendências de conteúdo real (não de código): fotos reais de
Thiago/Zé nos slots de retrato, vídeo 9:16 do Zé, e o `LEAD_WEBHOOK_URL` para o POST gravar
em algum lugar. Opcional de acabamento: afinar o norte do contorno do mapa e afastar BNE/OOL
da linha da costa.
**Monitor:** fora do escopo até todas as fases estarem verdes (regra de `AGENTS.md`).
