# prd-project1-s1 — COMO (recorte F1)
Arquivos que você DONA (crie só estes):
  src/components/brand.tsx  src/components/preloader.tsx  src/components/header.tsx

## brand.tsx
`export function Brand({ className, tone }: { className?: string; tone?: 'dark' | 'light' })`
Logo "GoWise Education" em SVG inline: wordmark em Plus Jakarta Sans 800 + chevron
ascendente característico (dois traços em V invertido) em âmbar. Nitido em qualquer DPR,
sem dependência externa, sem <img>. `tone` controla a cor do texto via tokens.

## preloader.tsx
`export function Preloader({ onDone }: { onDone: () => void })`
- Fundo abyss, 100svh, fixed, z alto. Arco geográfico fino em âmbar (SVG path) ligando
  `23.5505° S (BR)` a `27.4705° S (BNE)`, desenhado por stroke-dashoffset.
- Contador `00% → 100%` em JetBrains Mono, e uma linha de coordenadas em mono.
- Duração total <= 1.2s. Ao terminar: animação de clip-path curtain e chamada de `onDone()`.
- Se `prefers-reduced-motion`: mostra 100% e chama `onDone()` quase imediatamente.
- Nunca bloqueia o SSR: renderiza só no cliente (useHydrated).

## header.tsx
`export function Header()`
- Pill sticky glass (glass-dark + hairline), centrado no topo, com margem.
- Esquerda: <Brand/>. Centro: `● BRISBANE NOW: HH:MM AEST` com o relógio real
  (useClock(BRISBANE_TZ) de @/lib/clocks) e ponto verde pulsante (animate-pulse-dot).
- Direita: âncoras `Cidades` `Cursos` `Sobre` (href="#cidades" etc.) + CTA âmbar
  `Iniciar Plano no Chat ↗` com micro-indicador verde.
- Esconde ao rolar para baixo, volta ao rolar para cima; `aria-hidden` quando escondido.
- Efeito magnético sutil no CTA (pointermove, sem lib nova).

## Restrições
Sem dependência nova. Sem cor crua. Copys em PT-BR. Respeitar reduced motion.
