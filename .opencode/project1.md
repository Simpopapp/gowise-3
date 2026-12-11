# PRD Master — GoWise Education Flagship Experience
**Classificação:** Web Experience / Interactive Conversational Funnel (Awwwards-tier)  
**Cliente:** GoWise Education (`gowiseeducation.com` | `@gowise.education`)  
**Sede Operacional:** Brisbane, QLD — Austrália | Atendimento Brasil & Global  
**Versão:** 1.0 (End-to-End Architecture: Macro ao Micro)

---

## 1. Visão Executiva & Tese do Produto

### 1.1 O Contexto Real da Marca
A **GoWise Education** atua desde **2016** ajudando estudantes brasileiros a planejarem intercâmbio com clareza, matrícula em cursos (Inglês, VET/Colleges e Universidades), orientação de visto e suporte real na chegada. Fundada por **Thiago Deoti** (`@deoteras`) — com mais de 13 anos de vivência internacional entre Austrália e Canadá e mais de 1.000 estudantes enviados para mais de 25 países — e com operação e rosto direto no dia a dia em solo australiano através do **Zé** (`@ze_na_australia`) em **Brisbane (QLD)**, a agência possui um posicionamento forte e antifrágil: **transparência sem romantização**, planejamento sério (incluindo forte apelo para o público **30+**) e suporte humano direto via WhatsApp (`+61 423 944 396`).

### 1.2 O Problema Atual & A Oportunidade
Hoje, o lead chega ao WhatsApp e recebe uma sequência manual de **6 perguntas de triagem** enviadas pelo Zé (idade, cidade/país atual, nível de inglês, se vai sozinho ou acompanhado, preferência de cidade na Austrália e previsão de início) para só então receber estimativa de custos e direcionamento.

Enquanto isso, a maioria das agências de intercâmbio possui sites genéricos, poluídos, com formulários frios de 8 campos que matam a conversão e não transmitem a energia real da Austrália nem a proximidade humana da equipe.

### 1.3 A Solução (Norte do Produto)
Construir uma **obra-prima digital interativa** que:
1. **Eleve a percepção de autoridade da GoWise Education** ao nível de consultoria internacional boutique (estética editorial cinematográfica + precisão técnica).
2. **Apresente o ecossistema completo do intercâmbio na Austrália** (cidades, tipos de curso, desafios reais, mito dos 30+ e suporte na chegada) de forma sensorial e imersiva.
3. **Substitua o formulário tradicional por um "Chat Diagnóstico Vivo" (Concierge Conversacional + Dossiê em Tempo Real)** onde o usuário conversa com o fluxo inteligente do Zé usando controles táteis impressionantes (dials, seletores espaciais, cards cinéticos) enquanto assiste seu **Plano de Voo Personalizado ("GoWise Flight Plan")** ser montado ao vivo na tela — e envia tudo estruturado com 1 clique direto para o WhatsApp oficial (`+61 423 944 396`) e CRM.

### 1.4 KPIs de Sucesso
- **Taxa de conclusão do Chat Diagnóstico:** > 65% dos usuários que iniciam o Step 1.
- **Conversão Visitante → Lead Qualificado no WhatsApp:** > 14% (benchmark de mercado em formulários comuns: 2–4%).
- **Qualidade do Handoff:** 100% dos leads chegando ao WhatsApp do Zé com os 7 pontos essenciais já estruturados, reduzindo o tempo de triagem manual em ~80%.
- **Performance Core Web Vitals:** LCP < 1.8s, CLS < 0.05, 60fps constantes em animações e shaders.

---

## 2. Direção de Arte, Identidade Visual & Design System

### 2.1 Conceito Estético: *"Pacific Horizon & Precision Navigation"*
A linguagem visual nasce da fusão entre o **calor solar da costa leste australiana** (Brisbane, Gold Coast, Sydney) e a **precisão gráfica de cartões de embarque, mapas aeronáuticos e design editorial contemporâneo**.

- **Respeito e Evolução do DNA GoWise:** A marca atual usa preto profundo, branco nítido e o característico **âmbar/laranja solar (`#F7941D`)** com o chevron ascendente no logo. Em vez de um site "preto e laranja genérico", elevamos essa assinatura para uma paleta sofisticada que alterna momentos luminosos (*Sunlit Sand*) com seções de alto contraste imersivo (*Deep Pacific Abyss*).

### 2.2 Sistema de Cores (Design Tokens)
```css
:root {
  /* Superfícies */
  --bg-abyss: #071318;          /* Preto oceânico profundo (Hero, Chat Stage, Footer) */
  --bg-slate-teal: #0E242D;     /* Cartões escuros e painéis de vidro */
  --bg-sand: #F6F3EC;           /* Areia editorial quente (seções de leitura/cidades) */
  --bg-paper: #FFFFFF;          /* Superfície pura de contraste para o Dossiê */

  /* Marca & Acento */
  --brand-amber: #F7941D;       /* Laranja solar original GoWise (CTAs primários, chevron) */
  --brand-amber-glow: #FFB347;  /* Hover / estado ativo */
  --brand-eucalyptus: #1E6B52;  /* Verde sutil australiano para status positivos / visto */
  --brand-pacific: #00A8C6;     /* Ciano oceânico para dados de mapa e coordenadas */

  /* Tipografia */
  --text-on-dark: #F4F1EA;
  --text-muted-dark: #94A8B0;
  --text-on-light: #0A191F;
  --text-muted-light: #526770;

  /* Bordas & Glassmorphism */
  --border-hairline-dark: rgba(244, 241, 234, 0.12);
  --border-hairline-light: rgba(10, 25, 31, 0.10);
}
```

### 2.3 Sistema Tipográfico
Combinação de **Editorial Expressivo + Sans Geométrica de Alta Legibilidade + Monospace de Aviação/Dados**:
1. **Display / Títulos de Impacto:** `Instrument Serif` ou `Editorial New` (itálico estratégico apenas em palavras-chave emocionais, ex: *"Decisões **inteligentes** para sua vida na Austrália"*).
2. **UI & Corpo Principal:** `Plus Jakarta Sans` ou `Inter Tight` (tracking `-0.02em` em headings, `1.0` a `1.125rem` em leitura).
3. **Dados, Coordenadas, Preços & Etapas:** `JetBrains Mono` ou `Space Mono` (uppercase, `letter-spacing: 0.08em`) — usado em relógios ao vivo (`BNE 13:11 AEST`), códigos de aeroportos (`GRU → BNE`), estimativas em AUD e progresso do chat (`STEP 03 / 07`).

### 2.4 Gramática de Movimento (Motion Language)
- **Curva Mestra de Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (entrada rápida, desaceleração sedosa — sensação de aterrissagem suave).
- **Física de Interação no Chat:** Molas responsivas (`stiffness: 380, damping: 32`) para cards que encaixam no Dossiê do lado direito.
- **Scroll:** Inércia suave via **Lenis**, sincronizada quadro a quadro com `GSAP ScrollTrigger`.
- **Acessibilidade:** Respeito estrito a `@media (prefers-reduced-motion: reduce)`, desligando parallax e shaders intensos automaticamente.

---

## 3. Stack Tecnológica & Arquitetura de Frontend

Para entregar nível Awwwards sem sacrificar velocidade e SEO:

| Camada | Tecnologia Recomendada | Papel no Projeto |
| :--- | :--- | :--- |
| **Core Framework** | **Next.js 15+ (App Router) + React 19 + TypeScript** | SSR/SSG para SEO orgânico impecável, Server Actions e tipagem estrita. |
| **Estilização** | **Tailwind CSS v4 + CSS Variables** | Tokens semânticos fluidos e responsividade cirúrgica. |
| **3D & Shaders** | **Three.js / React Three Fiber (`@react-three/fiber`) + `drei` + GLSL Shaders** | Globo/arco de rota Brasil → Austrália na Hero/Mapa e background shader sutil de corrente oceânica no stage do chat. |
| **Coreografia & Scroll** | **GSAP 3 (`ScrollTrigger`, `SplitText`) + Lenis** | Revelações tipográficas linha a linha, pinning narrativo e transições entre seções escuras/claras. |
| **UI & Chat Transitions** | **Motion (`framer-motion`)** | Animações de `layoutId` (o chip clicado no chat "voa" e se acopla ao cartão do Plano de Voo!). |
| **Mídia & Vídeo** | **Mux / Cloudinary + `<video>` HLS/MP4 otimizado** | Vlogs e retratos verticais do Zé e Thiago carregando sob demanda com `IntersectionObserver`. |
| **Handoff & Analytics** | **Webhook REST + PostHog / GA4** | Captura de funil etapa a etapa no chat + envio para CRM (HubSpot/Pipedrive/Notion) antes do redirect para o WhatsApp. |

---

## 4. Arquitetura da Informação & User Flow Completo

### 4.1 Fluxo Macro do Usuário (End-to-End)
```
[01. Preloader: Rota GRU -> BNE]
       │
       ▼
[02. Hero Imersiva WebGL + Dual Clock + CTA Duplo]
       ├─► (Rota Rápida) "Montar meu Plano com o Zé" ──► Pula suave direto pro Stage do Chat (#flight-plan)
       │
       ▼ (Scroll Narrativo)
[03. Manifesto & Quem Somos: Thiago Deoti + Zé na Austrália (Desde 2016)]
       │
       ▼
[04. Explorador das Cidades & Trilhas (Sydney, Melbourne, Brisbane, Gold Coast)]
       │  *Usuário pode clicar "Simular esta cidade" -> já pré-seleciona no Chat!*
       ▼
[05. O PALCO PRINCIPAL: Chat Diagnóstico Interativo + Dossiê em Tempo Real]
       │  (7 Micro-etapas conversacionais com widgets visuais + cálculo de faixa de custo)
       │
       ▼
[06. Estado "Ready for Takeoff": Dossiê Pronto + Handoff WhatsApp (+61 423 944 396)]
       │  *Envia payload estruturado pro CRM + abre WhatsApp com mensagem formatada*
       ▼
[07. Transparência Radical ("7 Erros", Intercâmbio 30+, FAQ Vivo) & Prova Social]
       │
       ▼
[08. Footer Monumental]
```

### 4.2 Conectividade Contextual Inteligente (Micro-UX)
O site inteiro conversa com o Chat:
- Se o usuário estiver explorando **Brisbane** na seção de cidades e clicar em *"Quero planejar para Brisbane"*, a página desliza até o Chat com a preferência de cidade **já preenchida e destacada no Dossiê**, e o Zé adapta a fala inicial: *"Boa escolha! Brisbane é onde eu moro hoje — clima incrível e ótimo custo-benefício. Me conta só mais alguns detalhes..."*
- Se o usuário clicar num card sobre **"Intercâmbio depois dos 30 anos"**, o chat abre já com um selo estratégico para perfil 30+ ativo.

---

## 5. Especificação Detalhada Seção por Seção (Macro ao Micro)

### 5.1 Header Flutuante Minimalista & Preloader
- **Preloader (máx. 1.2s na primeira visita):** Fundo `#071318`, linha fina âmbar desenhando um arco geográfico com coordenadas `23.5505° S (BR) ────✈──── 27.4705° S (BNE)` e contador `00% → 100%` em `JetBrains Mono`. Ao completar, revela a Hero com efeito *clip-path curtain*.
- **Header (Sticky Glass Pill):**
  - Esquerda: Logo vetorial **GoWise Education** (reconstruído em SVG ultra-nítido).
  - Centro: Indicador vivo de status em Brisbane: `● BRISBANE NOW: HH:MM AEST` (relógio real via `Intl.DateTimeFormat('en-AU', { timeZone: 'Australia/Brisbane' })`) — reforça presença real na Austrália.
  - Direita: Links âncora curtos (`Cidades`, `Cursos`, `Sobre`) + Botão magnético primário âmbar: **`Iniciar Plano no Chat ↗`** (com micro-indicador verde pulsante ao lado da foto miniatura do Zé).

---

### 5.2 Seção 01 — Hero Cinematográfica ("Pacific Horizon")
- **Layout:** `100svh`, assimétrico, fundo em Shader WebGL discreto (ondas topográficas/oceânicas em 3D que reagem suavemente ao movimento do mouse) combinado com fotografia/vídeo editorial em máscara orgânica da costa australiana.
- **Copy Principal (H1 fluido `clamp(2.75rem, 6vw, 5.75rem)`):**
  > *Estude na Austrália com um plano **inteligente**, não no improviso.*
- **Subtítulo:**
  > Desde 2016 ajudando brasileiros a escolher o curso certo, entender custos reais e desembarcar com suporte de verdade em Sydney, Melbourne, Brisbane e Gold Coast.
- **Prova de Autoridade Integrada (Micro-bar):**
  `+1.000 histórias no exterior` • `Desde 2016` • `Suporte direto de Brisbane`
- **CTAs:**
  - Primário (Âmbar com efeito magnético): **`Montar meu Plano no Chat (2 min)`** — leva ao Chat Diagnóstico.
  - Secundário (Ghost hairline): **`Explorar Cidades`** — scroll suave.

---

### 5.3 Seção 02 — Autoridade Humana & História Real (Sem Clichês Corporativos)
*Diferente de agências sem rosto, a força da GoWise está no Thiago Deoti e no Zé.*
- **Estrutura Visual:** Seção clara (`#F6F3EC`) com alto respiro editorial e scroll-pinning suave.
- **Bloco A — A Visão do Fundador (Thiago Deoti):**
  - Retrato editorial + citação em destaque: *"Saí do Brasil aos 23 anos com uma mala e 6 meses de inglês. Construí empresa na Austrália e no Canadá. Hoje aplico 13 anos de estrada para que você não cometa os erros que custam caro"* (baseado na trajetória real do fundador).
  - Selos de transparência: Inglês (ELICOS), Cursos Técnicos (VET/Colleges), Universidades, Orientação de Visto & Acomodação.
- **Bloco B — Suporte em Solo Australiano (Zé na Austrália):**
  - Card interativo com vídeo-loop mudo estilo vertical (9:16) do Zé caminhando por Brisbane/Austrália (com botão opcional *unmute* para ouvir um recado de 15s de boas-vindas).
  - Menção sutil às outras frentes sob consulta: *"Foco total na Austrália — com consultoria sob medida também para Canadá, Nova Zelândia e EUA."*

---

### 5.4 Seção 03 — O Explorador Interativo da Austrália (Cidades & Trilhas)
Em vez de 4 cards estáticos chatos:
- **Esquerda (60%):** Mapa/Globo 3D minimalista da Austrália (Three.js) com pontos luminosos em **Brisbane, Gold Coast, Sydney e Melbourne**, conectado a uma galeria fotográfica de transição líquida (*WebGL displacement shader* ao trocar de cidade).
- **Direita (40%):** Painel Tático da Cidade Selecionada:
  - **Sydney:** *"Carreira & Escala Global"* — Vibe cosmopolita, maior mercado corporativo, custo mais elevado.
  - **Melbourne:** *"Cultura, Café & Vida Universitária"* — Criativa, multicultural, excelente educação superior.
  - **Brisbane:** *"Base GoWise • Clima & Equilíbrio"* — Solar o ano todo, comunidade em forte crescimento, ótimo custo-benefício.
  - **Gold Coast:** *"Praia, Lifestyle & Inglês/VET"* — Estudo à beira-mar, rotina ao ar livre vibrante.
  - **Trilhas de Estudo (Tabs rápidas dentro do painel):** `Inglês (ELICOS)` | `Colleges (VET)` | `Universidades`.
  - **Micro-CTA contextual:** Botão **`Pré-selecionar [Cidade] no meu Plano →`** que alimenta o estado global do Chat!

---

### 5.5 Seção 04 — A OBRA-PRIMA: Chat Diagnóstico Conversacional ("GoWise Flight Plan")
Esta é a peça central do projeto. **Proibido parecer um Typeform ou um widget genérico de chatbot no cantinho da tela.** Trata-se de uma **aplicação interativa em tela cheia / Split-Stage (`min-height: 92vh`)** ancorada no meio da página (`#flight-plan`).

#### 5.5.1 Arquitetura Visual do Split-Stage
1. **Coluna Esquerda (55%) — O Diálogo Vivo com o Zé:**
   - Cabeçalho do chat: Avatar vivo do Zé (`Zé • Consultor em Brisbane`) + status `Online na Austrália` + barra de progresso estilo altitude/rota (`01/07` a `07/07`) + botão sutil `Reiniciar`.
   - Histórico rolável com bolhas de mensagem com tipografia limpa, *stagger animation* suave e **indicador de digitação realista (300ms–550ms)** — rápido o suficiente para nunca frustrar, humano o suficiente para encantar.
   - **Área de Input Multimodal (NÃO é só caixa de texto!):** Cada pergunta renderiza um **Micro-Widget Interativo Artesanal** dentro do próprio fluxo da conversa. Após o usuário interagir e confirmar, o widget se colapsa elegantemente em uma "resposta de chat" enviada pelo usuário, permitindo inclusive **clicar para editar** qualquer resposta anterior!
2. **Coluna Direita (45% — Sticky) — O Dossiê Dinâmico ("GoWise Flight Plan"):**
   - Um documento tático estilizado como um **Cartão de Embarque / Blueprint de Intercâmbio** em dark-glass + detalhes âmbar.
   - Começa com slots tracejados (`AGUARDANDO DADOS...`) e vai se preenchendo ao vivo com animações de `layoutId` e contadores numéricos animados (`rolling numbers`) conforme o usuário responde no chat:
     - **Passageiro:** Nome + Origem (`Cidade/País`)
     - **Perfil Etário & Estratégia:** Badge dinâmico (ex: `Perfil Jovem Explorador` ou `Estratégia 30+ • Foco em Qualificação & Carreira`)
     - **Nível de Inglês & Trilha Sugerida:** (ex: `Básico → Recomendado: Inglês + VET`)
     - **Estrutura da Viagem:** (`Individual` / `Casal` / `Com Família`)
     - **Destino Alvo:** (`Brisbane`, `Sydney`, etc., com código IATA `BNE`, `SYD`, `MEL`, `OOL`)
     - **Janela de Embarque:** Mês/Semestre alvo + alerta automático de prazo ideal de visto
     - **Estimativa Preliminar de Investimento Inicial (Range Educativo):** Calculado dinamicamente em **AUD & BRL** (deixando claro que é uma estimativa inicial que o Zé refinará com promoções vigentes de escolas).

*(No Mobile `< 1024px`: O Dossiê vira uma barra compacta expansível no topo do stage — "Ver meu Plano ao vivo [4/7]" — que abre como bottom-sheet suave quando tocada, mantendo o chat 100% fluido e focado para o polegar.)*

---

#### 5.5.2 Fluxo Detalhado das Etapas do Chat (Mapeado 1:1 com o WhatsApp do Zé + Upgrades de Conversão)

- **Step 0 — Abertura do Zé (Auto-iniciada ao entrar na viewport ou clicar no CTA):**
  - *Zé diz:* `"Opaaa, beleza? Aqui é o Zé, direto de Brisbane! 🇦🇺 Vou te ajudar a montar teu planejamento real pra estudar na Austrália."`
  - *Zé diz:* `"Pra eu já calcular teus caminhos, cidades e estimativa de custos sem enrolação, como posso te chamar?"`
  - **Widget 0:** Input tipográfico minimalista grande (`Seu nome ou apelido...`) + Enter/Botão magnético.

- **Step 1 — Idade *(Pergunta 1 do Zé)*:**
  - *Zé diz:* `"Prazer, [Nome]! Qual é a sua idade atual?"`
  - **Widget 1 (Dial / Slider Tátil + Chips Rápidos):**
    - Slider horizontal magnético de `16` a `60+` anos com feedback tátil visual e atalhos rápidos (`18–24`, `25–29`, `30–39`, `40+`).
    - **Inteligência Contextual em Tempo Real:**
      - Se `30+`: Zé responde com validação imediata: *"Massa! Muita gente acha que 30+ é tarde, mas atendemos vários estudantes nessa faixa — só exige um planejamento mais estratégico de curso e visto."* (conecta diretamente com os conteúdos reais do Instagram `@gowise.education`!).
    - *Atualiza no Dossiê:* Campo Idade + Tag de Estratégia.

- **Step 2 — Cidade e País Atual *(Pergunta 2 do Zé)*:**
  - *Zé diz:* `"Em que cidade e país você mora atualmente?"`
  - **Widget 2 (Combobox Inteligente):**
    - Input com autocomplete instantâneo (ex: `São Paulo, Brasil`, `Curitiba, Brasil`, `Lisboa, Portugal`, etc.) + chips de capitais comuns para 1-clique.
    - *Micro-magia:* Assim que escolhe, o Dossiê calcula e exibe a **diferença de fuso horário** e distância de voo estimada até a Austrália!

- **Step 3 — Nível de Inglês *(Pergunta 3 do Zé)*:**
  - *Zé diz:* `"Como você avalia seu nível de inglês hoje?"`
  - **Widget 3 (3 Cards Táteis com Micro-Exemplos):**
    1. **Básico** — *"Entendo palavras soltas ou ainda travo pra conversar."* → Sugere início via ELICOS (Curso de Inglês).
    2. **Intermediário** — *"Me viro no dia a dia, mas quero fluência ou partir pra um college."* → Sugere Inglês curto + VET.
    3. **Avançado** — *"Consigo trabalhar, assistir aulas ou fazer entrevistas em inglês."* → Destrava acesso direto a VET, Graduação ou Pós/Mestrado.
  - *Atualiza no Dossiê:* Nível + Trilha de Cursos Recomendada (`ELICOS` / `VET` / `Higher Ed`).

- **Step 4 — Sozinho(a) ou Acompanhado(a) *(Pergunta 4 do Zé)*:**
  - *Zé diz:* `"Você pretende vir sozinho(a) ou acompanhado(a)?"`
  - **Widget 4 (Seletor Visual de Tripulação / Crew Selector):**
    - `Só eu (Solo)`
    - `Em Casal (Eu + Parceiro/a)`
    - `Com Família / Filhos`
    - *Se Casal ou Família:* Zé acrescenta micro-nota útil: *"Boa! Já vou considerar as regras de visto de acompanhante e acomodação no nosso plano."* e o Dossiê ajusta automaticamente o multiplicador de custo de vida e requisitos de visto.

- **Step 5 — Preferência de Cidade na Austrália *(Pergunta 5 do Zé)*:**
  - *Zé diz:* `"Já tem alguma cidade favorita na Austrália ou quer que eu te ajude a comparar?"`
  - **Widget 5 (Mini-Cards Visuais com Foto + Vibe + Custo Relativo `$` a `$$$`):**
    - `Sydney (SYD)` — Carreira & Metrópole (`$$$`)
    - `Melbourne (MEL)` — Cultura & Educação (`$$$`)
    - `Brisbane (BNE)` — Sol & Equilíbrio (`$$`)
    - `Gold Coast (OOL)` — Praia & Lifestyle (`$$`)
    - `Ainda não decidi / Quero recomendação` — Abre recomendação automática com base nas respostas anteriores!
  - *(Se o usuário já clicou numa cidade na Seção 03, ela aparece pré-marcada com selo "Pré-selecionada" para ele apenas confirmar com 1 clique).*

- **Step 6 — Quando pretende iniciar *(Pergunta 6 do Zé)*:**
  - *Zé diz:* `"E quando você imagina estar embarcando ou iniciando as aulas?"`
  - **Widget 6 (Timeline Magnética de Janelas):**
    - `Nos próximos 3 a 6 meses` *(Alerta visual âmbar: "Janela apertada — precisamos agilizar matrícula e visto!")*
    - `Entre 6 e 12 meses` *(Badge verde: "Janela ideal de planejamento!")*
    - `Em 2027 ou mais pra frente` *(Badge azul: "Tempo ótimo pra reserva financeira e inglês.")*
    - `Ainda estou pesquisando datas`

- **Step 7 — Contato & Geração do Plano de Voo (Fechamento sem Atrito):**
  - *Zé diz:* `"Show, [Nome]! Seu Plano de Voo está montado aqui ao lado. Deixa seu WhatsApp (e e-mail opcional) pra eu salvar seu dossiê e a gente já continuar direto no WhatsApp com os valores exatos de escolas!"`
  - **Widget 7:** Input mascarado internacional de WhatsApp (com seletor de DDI `+55`, `+61`, `+351`, etc.) + E-mail opcional.

---

#### 5.5.3 O Momento "Clímax" (Estado Final do Chat: *Ready for Takeoff*)
Ao confirmar o Step 7:
1. O Dossiê à direita recebe um carimbo animado estilo passaporte/embarque: **`STATUS: FLIGHT PLAN READY • REF #GW-XXXX`**.
2. Um payload é disparado silenciosamente em background (`POST /api/leads`) para salvar no CRM / Webhook da GoWise (garantindo que o lead nunca se perca mesmo se ele fechar a aba).
3. Na coluna do chat, surge o **Cartão de Handoff Definitivo**:
   - Pré-visualização da mensagem exata que vai pro WhatsApp (transparência total).
   - **Botão Heroico Pulsante (Verde WhatsApp + Âmbar GoWise):**
     **`Enviar meu Plano para o Zé no WhatsApp ↗`**
   - Link secundário: **`Baixar Resumo em Imagem/PDF`** (gera via HTML5 Canvas um cartão lindíssimo estilo *Boarding Pass* para o usuário guardar ou compartilhar com o cônjuge/família!).

##### Formato Exato da Mensagem Gerada para `https://wa.me/61423944396?text=...`:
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
*(Resultado: O Zé recebe exatamente as 6 informações que ele pede no Print 1, já limpas, organizadas e prontas para fechar a matrícula.)*

---

### 5.6 Seção 05 — Transparência Radical ("7 Erros & FAQ Vivo")
Inspirada diretamente nos carrosséis de alto engajamento do Instagram `@gowise.education` e nos podcasts/vlogs do `@ze_na_australia`:
- **Horizontal Marquee / Stack de Cards Interativos ("7 Erros Que Quase Todo Mundo Comete Antes de Ir Pra Austrália"):**
  - Ex: *"Escolher cidade só pelo Instagram"*, *"Subestimar comprovação financeira e regras de visto"*, *"Achar que depois dos 30 não dá mais"*, *"Chegar sem plano de acomodação e TFN/ABN"*.
  - Cada card abre uma pílula objetiva de orientação e tem um micro-link *"Tirar dúvida sobre isso no Chat"*.
- **FAQ Editorial em Acordeão Assimétrico:**
  - Com quais cursos a GoWise trabalha? (Inglês, VET, Universidades)
  - Como funciona a cobrança / assessoria da agência?
  - Posso trabalhar enquanto estudo na Austrália?
  - Tenho mais de 30 anos, ainda consigo visto de estudante?
  - Vocês dão suporte depois que eu chego na Austrália? (Moradia, documentos, adaptação)

---

### 5.7 Seção 06 — Comunidade Real & Conteúdo Vivo
- Grid editorial estilo cinema com recortes reais dos canais da GoWise / Zé / Thiago Deoti (YouTube e Instagram), evitando embeds pesados de iframe que derrubam o Lighthouse: usar **thumbnails em alta resolução com player modal leve sob demanda**.

---

### 5.8 Seção 07 — Footer Monumental & Correção de Branding
- Tipografia massiva de borda a borda: **`GO WISE.`** com o chevron característico reagindo ao hover.
- Relógios em tempo real: `BRISBANE (HQ)` vs `SÃO PAULO`.
- **Links Oficiais & Correção Técnica:**
  - WhatsApp Direto: `+61 423 944 396`
  - E-mail oficial: **`info@gowiseeducation.com`** *(Nota de auditoria: no perfil do WhatsApp Business atual existe um erro de digitação `info@gowiseeducstion.com` — corrigir no site e sinalizar ao cliente para ajustar no WhatsApp Business!).*
  - Redes: `@gowise.education`, `@ze_na_australia`, `@deoteras`.

---

## 6. Arquitetura de Dados & Lógica do Motor de Estimativa (Sem Alucinação)

### 6.1 Schema TypeScript do Plano de Voo
```typescript
export type EnglishLevel = 'basico' | 'intermediario' | 'avancado';
export type TravelCompanion = 'sozinho' | 'casal' | 'familia';
export type AusCity = 'sydney' | 'melbourne' | 'brisbane' | 'gold-coast' | 'indeciso';
export type StartTimeline = '3-6-meses' | '6-12-meses' | '2027-mais' | 'pesquisando';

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
  createdAt: string;
}
```

### 6.2 Motor Determinístico de Recomendação no Frontend
Para que o Dossiê em tempo real seja **útil, responsável e verídico** (sem inventar preços falsos de escolas específicas):
- **Trilha Sugerida:**
  - `basico` → **"Curso de Inglês (ELICOS) + Planejamento de Progressão"**
  - `intermediario` → **"Inglês Intensivo Curto ou Curso Técnico (VET)"**
  - `avancado` → **"Cursos Técnicos (VET), Graduação ou Pós-Graduação"**
- **Multiplicador Transparente de Custo de Vida / Preparação:**
  - Apresentar **faixas orientativas** com disclaimer explícito: *"Estimativa educativa para planejamento inicial (visto + primeiros meses + curso inicial). Valores exatos dependem de promoções vigentes dos colleges e câmbio do dia."*
  - Aplicar peso visual por cidade (`Brisbane / Gold Coast` = índice base `1.0x`; `Sydney / Melbourne` = índice `1.18x`) e por companhia (`Casal` / `Família` considerando taxas adicionais de visto de dependente e moradia maior).

---

## 7. Requisitos Não-Funcionais, Performance & QA Nível Awwwards

### 7.1 Orçamento de Performance (Performance Budget)
- **WebGL Responsivo:** O canvas 3D deve usar `dpr={[1, 1.75]}`, pausar o loop de renderização (`frameloop="demand"` ou `IntersectionObserver`) quando o usuário rolar para longe da Hero/Mapa, evitando aquecimento de bateria em smartphones.
- **Fontes:** `next/font` com `display: swap` e preload apenas dos pesos usados (400, 500, 600, 700).
- **Bundle JS inicial:** `< 180KB` gzipped na primeira rota; componentes Three.js carregados via `dynamic(..., { ssr: false })` com skeleton elegante.

### 7.2 Acessibilidade & UX Defensiva
- Todas as etapas do Chat Diagnóstico totalmente navegáveis por teclado (`Tab`, `Enter`, setas no slider de idade).
- Caso o usuário clique fora ou recarregue a página no meio do preenchimento, **persistir o progresso em `sessionStorage`** com banner discreto: *"Continuar seu plano de onde parou?"*
- Caso haja bloqueador de popup no redirect do WhatsApp, exibir link explícito de fallback + botão `"Copiar resumo para colar no WhatsApp"`.

---

## 8. Roadmap de Execução (Ponta a Ponta)

1. **Sprint 1 — Design System, Copy & Motion Prototype (Dias 1–4):**
   - Definição final dos tokens visuais, vetorização do logo GoWise, protótipo interativo do Split-Stage do Chat + Dossiê no Figma/código.
2. **Sprint 2 — Core Engine, WebGL & Seções Narrativas (Dias 5–10):**
   - Setup Next.js + Lenis + GSAP, criação do shader oceânico da Hero, Seção Thiago & Zé, e Explorador das 4 Cidades com estado compartilhado.
3. **Sprint 3 — Chat Diagnóstico "Obra-Prima" & Handoff (Dias 11–16):**
   - Implementação dos 7 micro-widgets táteis, lógica de edição retroativa no chat, animação `layoutId` do Dossiê, geração de cartão exportável (Canvas) e integração com WhatsApp + Webhook CRM.
4. **Sprint 4 — Polimento Awwwards, Áudio/Vídeo & QA (Dias 17–21):**
   - Otimização 60fps em Safari iOS e Android Chrome, revisão de microcopy, testes de conversão end-to-end até o WhatsApp `+61 423 944 396`, auditoria Lighthouse (`95+` Performance, `100` SEO/Accessibility).

---

### 💡 Bônus de Consultoria Estratégica para a GoWise Education (Quick Wins Reais)
1. **Corrigir o e-mail no WhatsApp Business:** Atualmente aparece `info@gowiseeducstion.com` (com "s" no lugar de "a"). Padronizar tudo para `info@gowiseeducation.com`.
2. **Parametrização UTM no WhatsApp:** Criar links curtos rastreáveis ou código de referência na mensagem final (`REF #GW-XXXX`) para o Zé saber exatamente quantos alunos fecharam matrícula vindo do novo site vs. Instagram DM.
3. **Botão "Modo Rápido" para tráfego pago:** Para anúncios diretos de Instagram Ads (ex: *"Intercâmbio 30+ na Austrália"*), suportar URLs como `gowiseeducation.com/?perfil=30plus#flight-plan` ou `/?cidade=brisbane#flight-plan` que já abrem o site direto no Chat Diagnóstico pré-contextualizado!
