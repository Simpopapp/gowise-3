# PRD — GoWise Education Flagship Experience
**Pilar 2 de 3 (o COMO).** Derivado de `project1.md` (pilar 1, fonte de verdade do escopo).
**Projeto:** Web experience interativa / funnel conversacional nível Awwwards.
**Cliente:** GoWise Education — Brisbane, QLD · atendimento Brasil & global.
**Versão do PRD:** 1.0 · alinhado ao `project1.md` v1.0 (título, escopo e fases conferidos).
**Precedência:** escopo (o quê) → planejamento > PRD > roadmap · no "como", este PRD manda.

---

## 0. Regras deste PRD

- Este arquivo não copia o planejamento: ele **confirma no código o que o planejamento
  afirma**, escolhe a solução técnica real do ambiente e fixa escopo por fase + critérios
  de aceite verificáveis.
- Nenhuma pergunta é feita ao usuário durante o remix: dúvida técnica → decide-se aqui e
  registra-se a decisão (seção 3).
- Nada é declarado "pronto" sem gate verde (seção 12).
- Números de preço são **faixas educativas configuráveis** com disclaimer explícito — o
  planejamento exige "sem alucinação" (seção 9).

---

## 1. Confirmação do ambiente (planejamento × código real)

O planejamento foi escrito assumindo Next.js 15 App Router. O repositório real é outro.
Isto foi verificado em disco antes de qualquer decisão:

| # | O planejamento afirma | O código real diz | Consequência |
|---|---|---|---|
| 1.1 | "Next.js 15+ (App Router) + React 19" | `package.json`: `@tanstack/react-start` 1.168.60, `@tanstack/react-router` 1.170.41, React 19.2, Vite 8.1.5, `nitro` 3.0.260603-beta | Stack fixo em TanStack Start v1. Ver D-01. |
| 1.2 | `next/font` com `display: swap` | Tailwind v4 via `@tailwindcss/vite`; `src/styles.css` começa com `@import "tailwindcss" source(none)` | Lightning CSS resolve `@import` no filesystem: fontes vão em `<link>` no `head()` de `__root.tsx`. Ver D-02. |
| 1.3 | Tokens em hex (`#071318` etc.) | `src/styles.css`: `@theme inline` + `:root`/`.dark` em **oklch obrigatório** | Paleta convertida para oklch (seção 5.1). Ver D-03. |
| 1.4 | Three.js / R3F / drei para globo e shaders | Nenhum pacote 3D instalado; `rolldown` 1.2.1 com override fixo | WebGL2 cru para o shader da Hero + SVG autoral para o mapa. Ver D-04 e D-05. |
| 1.5 | GSAP + Lenis + Motion | Não instalados | Instalados em F0 (seção 11). Ver D-06. |
| 1.6 | "Webhook REST + PostHog/GA4 + CRM" | Nenhuma credencial de CRM/analytics em secrets | Rota `POST /api/public/leads` com repasse opcional por secret; handoff WhatsApp é a garantia. Ver D-07. |
| 1.7 | `sessionStorage` + banner de retomada | `src/hooks/` só tem `use-mobile.tsx` | Hook próprio `useFlightPlan` com persistência. Ver D-08. |
| 1.8 | "Baixar resumo em imagem/PDF" | Sem `html2canvas`/`jspdf` | Canvas 2D desenhado à mão, sem dependência nova. Ver D-09. |
| 1.9 | Lighthouse 95+ / bundle < 180KB inicial | `src/routes/index.tsx` é placeholder `data-lovable-blank-page-placeholder`; `__root.tsx` com `title: "Lovable App"` | `/` é reescrito com a experiência; SEO por rota. Ver D-10 e D-19. |
| 1.10 | "Vlogs e retratos do Zé e Thiago" | Nenhuma mídia real do cliente no repositório | **Não** gerar retratos de pessoas reais. Usar paisagens/cityscapes geradas + quadros de retrato marcados como slot para a foto real. Ver D-11. |
| 1.11 | `docs/planning/` do monitor | Pasta inexistente; `roadmap-proj1.md` e `prd-project1.md` continham `null` | Pilares 2 e 3 nascem aqui. Monitor fora do escopo até o fim do roadmap (regra de `AGENTS.md`). |

**Conclusão de alinhamento:** planejamento, PRD e roadmap tratam do mesmo projeto e versão
(GoWise Flagship, 8 seções, chat de 7+1 etapas, handoff WhatsApp `+61 423 944 396`).
Nenhum refazimento é necessário.

---

## 2. Norte do produto (invariáveis)

Isto não muda em nenhuma fase, em nenhuma decisão:

1. **O Chat Diagnóstico é o produto.** As outras seções existem para levá-lo até lá.
2. **Proibido parecer Typeform ou chatbot no cantinho da tela.** É split-stage de tela
   cheia (`min-height: 92vh`) com dossiê se montando ao vivo.
3. **O Zé recebe exatamente os 7 pontos essenciais** já estruturados, em 1 clique.
4. **Transparência sem romantização** é o tom: sem preço inventado de escola, sem promessa
   de visto, sem "garantimos".
5. **A marca é respeitada:** preto profundo, branco nítido, âmbar `#F7941D`, chevron
   ascendente. Elevado, não substituído.
6. **Correção de branding obrigatória:** e-mail oficial `info@gowiseeducation.com`
   (o WhatsApp Business atual tem `info@gowiseeducstion.com` — erro a sinalizar ao cliente).

---

## 3. Decisões técnicas (registro normativo)

### D-01 — Stack: TanStack Start v1, não Next.js
O harness não aceita outro framework. Todo o valor que o planejamento buscava no App Router
(SSR, SEO, server actions, tipagem estrita) é entregue por:
- **SSR/SSG** por rota em `src/routes/*` com `head()` próprio.
- **Server functions** (`createServerFn`) para lógica interna.
- **Rotas de servidor** em `src/routes/api/public/*` para chamadas externas.
Nada de `react-router-dom`, `src/pages/`, `App.tsx` ou layout estilo Next.

### D-02 — Fontes via `<link>` no `head()` de `__root.tsx`
Nunca `@import` remoto em `src/styles.css` (falha no build Lightning CSS).
Trio tipográfico (todos com weights subsets no Google Fonts):
- **Display:** `Instrument Serif` (400 + 400 italic) — itálico só em palavras emocionais.
- **UI/corpo:** `Plus Jakarta Sans` (400, 500, 600, 700) — tracking `-0.02em` em headings.
- **Dados/aviação:** `JetBrains Mono` (400, 500, 700) — uppercase, `letter-spacing 0.08em`.
`preconnect` para `fonts.googleapis.com` e `fonts.gstatic.com`; `display=swap`.

### D-03 — Paleta em oklch dentro do tema Tailwind v4
Valores convertidos do hex do planejamento (conversão sRGB→oklab exata, já executada):

| Token | Hex de origem | oklch |
|---|---|---|
| `--bg-abyss` | `#071318` | `oklch(0.1779 0.0204 226.10)` |
| `--bg-slate-teal` | `#0E242D` | `oklch(0.2468 0.0327 227.06)` |
| `--bg-sand` | `#F6F3EC` | `oklch(0.9645 0.0098 87.47)` |
| `--bg-paper` | `#FFFFFF` | `oklch(1 0 0)` |
| `--brand-amber` | `#F7941D` | `oklch(0.7542 0.1652 62.85)` |
| `--brand-amber-glow` | `#FFB347` | `oklch(0.8208 0.1486 72.10)` |
| `--brand-eucalyptus` | `#1E6B52` | `oklch(0.4744 0.0847 167.15)` |
| `--brand-pacific` | `#00A8C6` | `oklch(0.6743 0.1201 216.54)` |
| `--text-on-dark` | `#F4F1EA` | `oklch(0.9585 0.0098 87.47)` |
| `--text-muted-dark` | `#94A8B0` | `oklch(0.7187 0.0252 223.82)` |
| `--text-on-light` | `#0A191F` | `oklch(0.2031 0.0238 225.86)` |
| `--text-muted-light` | `#526770` | `oklch(0.5000 0.0290 225.83)` |

Regras:
- Todos os tokens entram em `:root` + registro em `@theme inline` como `--color-*`.
- O site inteiro é **dark por padrão** (`abyss`), com seções claras (`sand`, `paper`)
  alternadas — a alternância luminosa é a assinatura, não um modo escuro opcional.
- `--radius` base: `0.5rem` (cartões de embarque são retos; raio grande derruba a estética).
- **Nunca** utilitários de cor crus (`text-white`, `bg-black`, `bg-[#...]`) em componentes.

### D-04 — Hero: shader WebGL2 cru, sem Three.js
Motivos: budget de bundle (D-16), ausência de pacote 3D, e controle fino do visual.
- Um único `<canvas>` com contexto `webgl2`, vertex quad fullscreen + fragment shader de
  **ondas topográficas oceânicas** (fBm de simplex + isotérmicas + deslocamento por mouse).
- Uniforms: `uTime`, `uMouse`, `uProgress`, `uAbyss`/`uAmber`/`uPacific` (cores do tema).
- `dpr` limitado a `min(devicePixelRatio, 1.75)`; `frameloop` por demanda:
  pausa quando o canvas sai da viewport (`IntersectionObserver`) e em `prefers-reduced-motion`.
- Fallbacks obrigatórios: sem WebGL2 → gradiente estático em CSS; erro de shader → mesma
  grade; `prefers-reduced-motion` → frame único, sem loop.

### D-05 — Explorador da Austrália: SVG autoral, não globo 3D
- Mapa da Austrália desenhado como path SVG **simplificado e autoral** (não precisa de
  contorno geodésico perfeito: precisa de ler como Austrália e ser bonito).
- 4 nós luminosos (`BNE`, `OOL`, `SYD`, `MEL`) + arco de voo `GRU → BNE` animado por
  `stroke-dashoffset`, com aeronave em `<text>`/path seguindo o arco.
- Troca de cidade: painel lateral com transição "líquida" (mask + blur + scale) e
  foto/cityscape com displacement em CSS/SVG filter.
- Ganhos: nitidez em qualquer DPR, acessível por teclado, ~0 KB de bundle extra.

### D-06 — Movimento: GSAP + ScrollTrigger + Lenis + Motion
- `gsap` (com `ScrollTrigger`), `lenis`, `motion` (pacote atual do framer-motion).
- Curva mestra: `cubic-bezier(0.22, 1, 0.36, 1)` — exposta em `src/lib/motion.ts` como
  `EASE_MASTER`, `SPRING_CARD = { stiffness: 380, damping: 32 }`.
- Lenis inicializado **uma vez**, em `useEffect`, com `prefers-reduced-motion` → desligado.
- `ScrollTrigger` com `refresh` após montagem e `matchMedia` para desligar pin no mobile.
- `layoutId` do Motion para o chip que "voa" do chat para o dossiê.

### D-07 — Handoff: rota pública com repasse opcional
`POST /api/public/leads` (prefixo que bypassa auth do site, então o handler se valida):
- Valida payload com `zod` no servidor; rejeita fora do schema (400).
- Rate-limit leve por IP em memória (bucket simples) para não virar spam-open-endpoint.
- Se o secret `LEAD_WEBHOOK_URL` existir → `fetch` do payload para ele (timeout 4s,
  falha não bloqueia o usuário).
- Sempre devolve `{ ok: true, ref: "GW-XXXX" }` — o `ref` é o que aparece no carimbo.
- **A garantia do lead é o deep link do WhatsApp**, não o webhook: o botão do handoff é
  construído no cliente e funciona mesmo se o POST falhar.
- Upgrade path documentado (seção 13): tabela no Lovable Cloud quando o cliente quiser CRM.

### D-08 — Estado do plano: reducer + sessionStorage
- `FlightPlanProvider` (context + `useReducer`) com o schema do planejamento (seção 8.1).
- Persistência em `sessionStorage` sob a chave `gowise:flight-plan:v1`, escrita em debounce.
- Leitura **só** em `useEffect` (nunca em `useState` initializer → hydration mismatch).
- Banner discreto "Continuar seu plano de onde parou?" quando houver sessão salvo.
- `sessionId` gerado uma vez (`crypto.randomUUID()` com fallback).

### D-09 — Boarding pass exportável: Canvas 2D à mão
- `drawBoardingPass(ctx, plan)` desenha o cartão (fundo abyss, hairlines âmbar, mono para
  dados, chevron GoWise, `REF #GW-XXXX`) em 1600×1000 e dispara `toDataURL('image/png')`.
- Sem `html2canvas`, sem `jspdf`: zero dependência nova, resultado determinístico.
- Botão secundário "Copiar resumo para colar no WhatsApp" como fallback de popup bloqueado.

### D-10 — Rota `/` é a experiência
`src/routes/index.tsx` perde o placeholder e compõe as 8 seções. Nada de
`src/routes/_app/index.tsx` nem de switch de páginas. Seções são blocos âncora
(`#cidades`, `#cursos`, `#sobre`, `#flight-plan`) dentro de `/`, porque a narrativa é
uma página só com scroll coreografado — exceto o que o planejamento pede como âncora.

### D-11 — Mídia: sem retratos fabricados de pessoas reais
Thiago Deoti e o Zé são pessoas reais. **Não** gerar imagens que finquem ser elas.
- Gerar apenas **cityscapes/paisagens** (Brisbane, Sydney, Melbourne, Gold Coast, costa)
  e texturas abstratas via `imagegen--generate_image`.
- Retratos: quadro editorial com monograma (`TD`, `Z`) + legenda + slot rotulado
  "foto real do cliente aqui", pronto para trocar por arquivo do cliente.
- Vídeo-loop vertical: `<video>` com poster gerado e `muted playsInline loop`; se não
  houver mídia real, o quadro mostra a paisagem com grão de filme e badge "vídeo real do Zé".

### D-12 — Mobile: dossiê vira bottom sheet
- `< 1024px`: dossiê sai da coluna e vira barra compacta fixa no topo do stage
  ("Ver meu Plano ao vivo [4/7]"), abrindo como bottom sheet suave via `vaul` (já instalado).
- Chat 100% fluida para o polegar; widgets com alvo de toque ≥ 44px.

### D-13 — Pré-contextualização por URL
- `?cidade=brisbane` → pré-seleciona a cidade no dossiê com selo "Pré-selecionada".
- `?perfil=30plus` → ativa selo estratégico 30+ e a fala de abertura do Zé se adapta.
- `#flight-plan` → rola até o stage ao montar (após o preloader).
- Parsing em `src/lib/flight-plan/entry-params.ts`, testável puro.

### D-14 — Copys são conteúdo de produto, não lorem
Toda fala do Zé, card de cidade, "7 erros" e FAQ vem do planejamento. Onde o planejamento
não traz texto, escreve-se em PT-BR no tom "transparência sem romantização" e o texto fica
no próprio módulo de dados (fácil de o cliente revisar).

### D-15 — Acessibilidade defensiva
- Chat operável por teclado: `Tab`, `Enter`, setas no dial de idade, `Escape` no sheet.
- `aria-live="polite"` na área de novas mensagens do Zé; `role="log"` no histórico.
- Foco visível com `--color-ring` âmbar; `:focus-visible` nunca removido.
- Contraste mínimo 4.5:1 no texto de leitura (muted sobre abyss confere no gate).
- `prefers-reduced-motion`: sem Lenis, sem pin, sem shader-loop, sem stagger.

### D-16 — Performance budget (gate, não aspiração)
- JS inicial da rota `< 180KB` gzip: shader, GSAP, Lenis e Motion entram **depois** da
  hidratação (`React.lazy` + `<ClientOnly>`-style gate via `useHydrated`).
- Imagens: `loading="lazy"`, `decoding="async"`, dimensões explícitas (CLS < 0.05).
- Nenhum iframe pesado: grid de conteúdo usa thumbnail + modal leve sob demanda.
- `LCP < 1.8s`: a Hero não espera fonte — `font-display: swap` + fallback métrico.

### D-17 — Clocks reais
`Intl.DateTimeFormat('en-AU', { timeZone: 'Australia/Brisbane' })` para `BNE HH:MM AEST`
e `America/Sao_Paulo` para `GRU`. Renderizados só no cliente (hidratação) com
`useEffect` + `setInterval(1000)`, limpo no unmount.

### D-18 — Motor de recomendação é determinístico e puro
`engine.ts` sem React, sem rede, sem `Date.now()` escondido (timeline vem como dado).
Testado com valores exatos (seção 9). É o que deixa o dossiê "útil e verídico".

### D-19 — SEO por rota
`/` tem `head()` próprio: título/descrição/og/twitter específicos da GoWise, `og:type=website`,
`twitter:card=summary_large_image`. `__root.tsx` perde "Lovable App". Sem `og:image` relativo.

### D-20 — Testes: regras do produto, não markup
Vitest (config já existe). Testa-se: motor de estimativa, trilha sugerida, formato exato da
mensagem do WhatsApp, avanço/validação de etapas, parsing de URL e `ref` do lead.
Um teste por regra, com valores concretos.

---

## 4. Arquitetura de informação e fluxo

```
[01 Preloader: arco GRU→BNE, 00%→100%, máx 1.2s]
        │
[02 Hero "Pacific Horizon": shader + dual clock + CTA duplo]
        ├── "Montar meu Plano no Chat" ──► rola para #flight-plan
        ▼
[03 Manifesto: Thiago (visão) + Zé (solo australiano) — desde 2016]
        ▼
[04 Explorador: mapa SVG + 4 cidades + trilhas ELICOS/VET/Higher Ed]
        │  "Pré-selecionar [Cidade] no meu Plano →" alimenta o store
        ▼
[05 PALCO: Chat Diagnóstico (8 micro-etapas) + Dossiê ao vivo]
        ▼
[06 Ready for Takeoff: carimbo REF + POST /api/public/leads + WhatsApp]
        ▼
[07 Transparência Radical: 7 Erros + FAQ + comunidade]
        ▼
[08 Footer monumental: GO WISE. + clocks + contatos corrigidos]
```

Conectividade contextual (micro-UX obrigatória):
- Cidade clicada no explorador → chat abre com a preferência preenchida e destacada, e a
  fala do Zé menciona a cidade.
- Card "30+" → chat abre com selo estratégico ativo.
- Erro da lista "7 Erros" → link "Tirar dúvida sobre isso no Chat" que abre o stage.

---

## 5. Design system

### 5.1 Tokens
Ver D-03. Além das cores, tokens de superfície e efeito:
```
--glass-dark:    linear-gradient(160deg, oklch(0.2468 0.0327 227.06 / .72), oklch(0.1779 0.0204 226.10 / .55))
--hairline-dark: oklch(0.9585 0.0098 87.47 / .12)
--hairline-light:oklch(0.2031 0.0238 225.86 / .10)
--glow-amber:    0 0 0 1px oklch(0.7542 0.1652 62.85 / .35), 0 18px 60px -18px oklch(0.7542 0.1652 62.85 / .45)
```

### 5.2 Tipografia (usos fixos)
| Uso | Fonte | Tratamento |
|---|---|---|
| H1/H2 de impacto | Instrument Serif | `clamp(2.75rem, 6vw, 5.75rem)`; itálico só em palavra emocional |
| Corpo/UI | Plus Jakarta Sans | headings `-0.02em`; leitura `1.0–1.125rem/1.65` |
| Dados | JetBrains Mono | uppercase, `0.08em`; clocks, IATA, preços, `STEP 03/07` |

### 5.3 Gramática de movimento
- Easing mestre `cubic-bezier(0.22,1,0.36,1)`; molas `380/32`.
- Revelação de texto linha a linha (SplitText-like feito à mão com spans + stagger).
- Pin narrativo só em ≥1024px.
- Nada anima sem `prefers-reduced-motion` respeitado.

---

## 6. Arquitetura de arquivos (contratos compartilhados)

Estes arquivos são a **camada de contrato** e nascem em F0, antes de qualquer onda paralela.
Ninguém os reescreve por fora: quem precisar de mudança registra no relatório.

```
src/lib/flight-plan/
  types.ts        StudentFlightPlan, enums (EnglishLevel, TravelCompanion, AusCity,
                  StartTimeline), FlightPlanStatus, LeadPayload, LeadRef
  cities.ts       CITIES: 4 cidades (id, nome, iata, custo $..$$$, vibe, copy tática,
                  trilhas, coordenadas no viewBox do SVG, índice de custo)
  steps.ts        STEPS[0..7]: id, fala do Zé, widget, validação, mensagem de erro,
                  fala de reforço condicional (30+, casal/família, cidade pré-selecionada)
  engine.ts       suggestTrack(level), estimateRange(plan) -> {audMin,audMax,brlMin,brlMax},
                  strategyBadge(age), timelineFlag(timeline), cityIndex(city)
  whatsapp.ts     buildLeadMessage(plan, est, ref) -> string, buildWaUrl(text) -> string
  entry-params.ts parseEntryParams(search) -> {city?, perfil30?}
  store.tsx       FlightPlanProvider, useFlightPlan(), reducer, sessionStorage v1
  boarding-pass.ts drawBoardingPass(ctx, plan, est, ref)
src/lib/
  motion.ts       EASE_MASTER, SPRING_CARD, useReducedMotion(), useHydrated()
  clocks.ts       useClock(timeZone) -> "HH:MM"
  seo.ts          head() helper por rota (opcional, se reduzir repetição)
src/components/
  preloader.tsx  header.tsx  hero.tsx  manifesto.tsx  city-explorer.tsx
  transparency.tsx  community.tsx  site-footer.tsx  brand.tsx (logo SVG GoWise)
  chat-stage/
    index.tsx dialogue.tsx widgets/*.tsx dossier.tsx handoff.tsx mobile-dossier.tsx
src/routes/
  index.tsx  __root.tsx  api/public/leads.ts
```

---

## 7. Especificação por seção

### 7.1 Preloader (máx 1.2s, 1ª visita)
- Fundo `abyss`; arco geográfico fino em âmbar com `23.5505° S (BR) ────✈──── 27.4705° S (BNE)`
  e contador `00% → 100%` em JetBrains Mono.
- Termina com `clip-path` curtain revelando a Hero. Não bloqueia quem já viu a sessão.
- Gate: nunca passa de 1.2s com rede normal; some do DOM ao concluir.

### 7.2 Header (sticky glass pill)
- Esq: logo GoWise em SVG nítido (chevron ascendente reconstruído).
- Centro: `● BRISBANE NOW: HH:MM AEST` (relógio real, D-17).
- Dir: âncoras `Cidades`, `Cursos`, `Sobre` + CTA âmbar magnético `Iniciar Plano no Chat ↗`
  com indicador verde pulsante.
- Some ao rolar para baixo, volta ao rolar para cima; `aria-hidden` quando fora.

### 7.3 Hero "Pacific Horizon"
- `100svh`, assimétrica, shader WebGL2 (D-04) + máscara orgânica com cityscape.
- H1: *Estude na Austrália com um plano **inteligente**, não no improviso.*
- Sub: desde 2016, curso certo, custos reais, desembarque com suporte em SYD/MEL/BNE/OOL.
- Micro-bar: `+1.000 histórias no exterior` • `Desde 2016` • `Suporte direto de Brisbane`.
- CTA primário âmbar magnético `Montar meu Plano no Chat (2 min)`; secundário ghost
  `Explorar Cidades`.
- Gate: 60fps medido no scroll; sem WebGL o fallback aparece; sem JS o H1 é lido no SSR.

### 7.4 Manifesto (autoridade humana)
- Seção `sand`, respiro editorial, pin suave.
- Bloco A — Thiago Deoti: retrato-slot (D-11) + citação real do planejamento + selos
  (ELICOS, VET/Colleges, Universidades, Visto & Acomodação).
- Bloco B — Zé: card vertical 9:16 com loop mudo (D-11) + botão de som + nota
  "consultoria sob medida também para Canadá, Nova Zelândia e EUA".
- Gate: nenhum texto inventado sobre a biografia; tudo confere com o planejamento.

### 7.5 Explorador da Austrália
- Esquerda 60%: mapa SVG (D-05) com 4 nós + arco GRU→BNE animado.
- Direita 40%: painel tático da cidade (copy do planejamento) + tabs `Inglês (ELICOS)` |
  `Colleges (VET)` | `Universidades` + micro-CTA `Pré-selecionar [Cidade] no meu Plano →`.
- Gate: trocar de cidade atualiza o painel e o mapa; o CTA pré-preenche o dossiê e rola
  para o chat.

### 7.6 Chat Diagnóstico (a obra-prima)
Split-stage `min-height: 92vh`, âncora `#flight-plan`.
- **Coluna esquerda 55%:** header com avatar do Zé, `Online na Austrália`, barra de
  progresso de rota `01/07…07/07`, `Reiniciar`; histórico rolável com stagger e
  indicador de digitação 300–550ms; área de input = **micro-widget artesanal** por etapa,
  que se colapsa em bolha de resposta e é **editável por clique**.
- **Coluna direita 45% sticky:** dossiê "GoWise Flight Plan" em dark-glass + âmbar,
  começando com `AGUARDANDO DADOS...` e preenchendo ao vivo com `layoutId` e
  rolling numbers: Passageiro, Perfil Etário & Estratégia, Nível + Trilha, Estrutura da
  Viagem, Destino (com IATA), Janela de Embarque (+ alerta de prazo), Estimativa AUD & BRL
  com disclaimer.
- Etapas (1:1 com o WhatsApp do Zé, com upgrades de conversão):
  - **S0 nome** — input tipográfico grande + Enter/botão magnético.
  - **S1 idade** — dial/slider 16–60+ com atalhos `18–24`, `25–29`, `30–39`, `40+`;
    30+ dispara validação imediata do Zé.
  - **S2 origem** — combobox com autocomplete + chips de capitais; dossiê calcula fuso e
    distância de voo estimada.
  - **S3 inglês** — 3 cards táteis com micro-exemplos → trilha sugerida.
  - **S4 companhia** — crew selector `Solo` / `Casal` / `Família` + nota de visto de
    acompanhante e ajuste de multiplicador.
  - **S5 cidade** — mini-cards com foto, vibe e `$..$$$` + `Ainda não decidi`
    (recomendação automática pelas respostas anteriores; pré-selecionada confirma em 1 clique).
  - **S6 timeline** — timeline magnética: `3–6 meses` (alerta âmbar), `6–12 meses`
    (badge verde), `2027+` (badge azul), `Pesquisando`.
  - **S7 contato** — WhatsApp com máscara + DDI (`+55`, `+61`, `+351`) e e-mail opcional.
- Gate: cada etapa tem validação e mensagem de erro; voltar e editar reabre o widget sem
  perder o resto do dossiê; nada rola a página de forma brusca.

### 7.7 Ready for Takeoff
- Carimbo animado `STATUS: FLIGHT PLAN READY • REF #GW-XXXX` no dossiê.
- `POST /api/public/leads` em background (D-07).
- Cartão de handoff: prévia exata da mensagem + botão verde/âmbar
  `Enviar meu Plano para o Zé no WhatsApp ↗` + `Baixar Resumo em Imagem` (D-09) +
  `Copiar resumo` (fallback).
- Gate: a mensagem final contém os 7 pontos + contato + estimativa + trilha; o deep link
  abre `wa.me/61423944396` com o texto codificado.

### 7.8 Transparência Radical + Comunidade
- Marquee/stack dos **7 Erros** (do planejamento, com os 4 citados + 3 no mesmo tom) com
  pílula de orientação e micro-link "Tirar dúvida sobre isso no Chat".
- FAQ acordeão assimétrico com as 5 perguntas do planejamento.
- Grid editorial de conteúdo real (YouTube/Instagram) com thumbnail + modal leve.
- Gate: nenhum embed pesado; links apontam para os perfis reais
  (`@gowise.education`, `@ze_na_australia`, `@deoteras`).

### 7.9 Footer monumental
- `GO WISE.` de borda a borda com chevron reagindo ao hover.
- Clocks `BRISBANE (HQ)` vs `SÃO PAULO`.
- WhatsApp `+61 423 944 396`, e-mail **`info@gowiseeducation.com`**, redes oficiais.
- Gate: o e-mail errado do WhatsApp Business não aparece em lugar nenhum.

---

## 8. Contratos de dados

### 8.1 `StudentFlightPlan`
```ts
export type EnglishLevel   = 'basico' | 'intermediario' | 'avancado';
export type TravelCompanion= 'sozinho' | 'casal' | 'familia';
export type AusCity        = 'sydney' | 'melbourne' | 'brisbane' | 'gold-coast' | 'indeciso';
export type StartTimeline  = '3-6-meses' | '6-12-meses' | '2027-mais' | 'pesquisando';

export interface StudentFlightPlan {
  sessionId: string;
  name: string;
  age: number | null;
  originCity: string;
  originCountry: string;
  englishLevel: EnglishLevel | null;
  companion: TravelCompanion | null;
  preferredCity: AusCity | null;
  timeline: StartTimeline | null;
  whatsapp: string;
  email?: string;
  preselectedFromMap?: boolean;
  perfil30Plus?: boolean;
  createdAt: string;
}
```

### 8.2 `LeadPayload` (validado com zod na rota)
`sessionId, name, age, originCity, originCountry, englishLevel, companion, preferredCity,
timeline, whatsapp, email?, ref, estimatedAudMin, estimatedAudMax, track`.
Limites: `name` 1–60, `age` 16–99, `whatsapp` 8–20 dígitos, `email` opcional ≤ 160.

---

## 9. Motor determinístico (números fixados)

Tudo aqui é **faixa educativa configurável**, com disclaimer obrigatório na UI:
*"Estimativa educativa para planejamento inicial (visto + primeiros meses + curso inicial).
Valores exatos dependem de promoções vigentes dos colleges e câmbio do dia."*
Os valores-base são placeholders honestos a confirmar com a GoWise — nunca apresentados
como preço de escola.

```
BASE_AUD (por pessoa, janela inicial)   SETUP_AUD (acomodação inicial, OSHC, docs, transporte)
  basico         3600 – 5200              2800 – 4200
  intermediario  4800 – 7400
  avancado       6900 – 11500
VISA_FEE_AUD = 1600                       FX_BRL_PER_AUD = 3.70 (câmbio de referência)

CITY_INDEX   brisbane 1.00 | gold-coast 1.00 | sydney 1.18 | melbourne 1.18 | indeciso 1.09
COMPANION    sozinho 1.00 | casal 1.72 | familia 2.35
```

Regra de cálculo (determinística, testável):
```
curso      = BASE_AUD[level]
custoVida  = SETUP_AUD * cityIndex(preferredCity)
visto      = VISA_FEE_AUD * (companion === 'sozinho' ? 1 : companion === 'casal' ? 2 : 3)
total      = (curso + custoVida + visto) * companionMultiplier
brl        = aud * FX_BRL_PER_AUD
```
Trilha sugerida (exata):
- `basico` → "Curso de Inglês (ELICOS) + Planejamento de Progressão"
- `intermediario` → "Inglês Intensivo Curto ou Curso Técnico (VET)"
- `avancado` → "Cursos Técnicos (VET), Graduação ou Pós-Graduação"

Badge de estratégia: `<30` → "Perfil Jovem Explorador" · `>=30` →
"Estratégia 30+ • Foco em Qualificação & Carreira".
Alerta de timeline: `3-6-meses` → âmbar "janela apertada" · `6-12-meses` → verde "ideal" ·
`2027-mais` → azul "ótimo para reserva" · `pesquisando` → neutro.

### 9.1 Mensagem do WhatsApp (formato exato, sem variação)
```text
Opa Zé! Acabei de montar meu Plano de Voo no site da GoWise 🇦🇺✈️

• Nome: [Nome]
• Idade: [Idade] anos
• Onde moro: [Cidade, País]
• Nível de inglês: [Básico / Intermediário / Avançado]
• Como pretendo ir: [Sozinho(a) / Casal / Família]
• Cidade de interesse: [Brisbane / Sydney / ...]
• Previsão de início: [6 a 12 meses / ...]
• Contato: [WhatsApp] | [Email]

Estimativa vista no site: [Range sugerido] | Trilha: [Ex: Inglês + VET]
Quero conversar sobre as melhores opções de curso e próximos passos!
```
URL final: `https://wa.me/61423944396?text=` + `encodeURIComponent(mensagem)`.

---

## 10. Requisitos não-funcionais

- **Performance:** D-16 (budget gateado).
- **Acessibilidade:** D-15.
- **Resiliência:** recarregar no meio do chat retoma com banner; popup bloqueado tem
  fallback de cópia; webhook fora não impede o handoff.
- **Segurança da rota pública:** validação zod + rate-limit + nenhum dado privado
  devolvido; a rota só aceita POST e só ecoa o `ref`.
- **Nada de segredo no cliente:** `LEAD_WEBHOOK_URL` só é lido dentro do handler
  (`process.env` no servidor).

---

## 11. Dependências a instalar (F0)

```
bun add gsap lenis motion
```
Nada mais: `vaul`, `zod`, `lucide-react`, `sonner` e o kit Radix já estão no `package.json`.
Three/R3F/drei **não** entram (D-04/D-05). `html2canvas`/`jspdf` **não** entram (D-09).

---

## 12. Gates de verificação (por fase e finais)

**Por fase:** `build-errors.log` sem erro · `bunx vitest run` verde · rota abre no browser ·
console sem erro novo · screenshot do trecho conferido por visão.

**Finais (só com todos verdes o remix se declara concluído):**
1. `/` sem placeholder; `title`/`og` da GoWise; `__root` sem "Lovable App".
2. Fluxo completo executado no browser: preloader → chat S0…S7 → carimbo → deep link com
   os 7 pontos + estimativa + trilha.
3. Pré-contextualização: `?cidade=brisbane` e `?perfil=30plus` funcionam.
4. Edição retroativa de resposta e retomada por `sessionStorage` funcionando.
5. `prefers-reduced-motion` sem animação de loop.
6. Mobile 390×844: dossiê em bottom sheet, chat operável com polegar.
7. E-mail `info@gowiseeducation.com` no lugar certo; o errado ausente.
8. `bunx vitest run` verde com os testes das regras do produto (D-20).

---

## 13. Upgrade path (fora do v1, registrado para não ser esquecido)

1. **Lovable Cloud** com tabela `flight_plan_leads` + política `anon INSERT` estreita,
   quando o cliente quiser histórico consultável no app.
2. **CRM real** (HubSpot/Pipedrive/Notion) plugado em `LEAD_WEBHOOK_URL`.
3. **PostHog/GA4** com eventos por etapa do funil.
4. **Mídia real** do cliente (retratos do Thiago e do Zé, vlogs verticais) substituindo os
   slots rotulados de D-11.
5. **Sinalizar ao cliente:** corrigir `info@gowiseeducstion.com` no WhatsApp Business.

---

## 14. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Bundle estourar com GSAP+Lenis+Motion | carga pós-hidratação, `React.lazy`, gate de budget em F8 |
| Shader WebGL derrubar Safari iOS | fallback CSS + `dpr` 1.75 + pausa por viewport |
| Lenis + ScrollTrigger brigar com Router | init único, `ScrollTrigger.refresh()` após mount, sem pin no mobile |
| Rota pública virar endpoint aberto | zod + rate-limit + resposta mínima (só `ref`) |
| Copys soarem a agência genérica | texto vem do planejamento; tom "sem romantização" revisado em F8 |
| Retrato fabricado de pessoa real | D-11: slots rotulados + só paisagens geradas |
| Projeto não caber num remix | roadmap com estado exato + linha "Próximo remix: …" |
