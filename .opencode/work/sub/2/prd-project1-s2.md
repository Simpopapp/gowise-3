# prd-project1-s2 — COMO (recorte F2)
Arquivos que você DONA:
  src/components/hero.tsx  src/components/hero-shader.ts

## hero-shader.ts (WebGL2 cru, SEM three.js)
`export function createOceanShader(canvas: HTMLCanvasElement, opts): { destroy(): void; setMouse(x,y): void; setProgress(p): void }`
- Contexto `webgl2` (`canvas.getContext('webgl2', { antialias: false, alpha: false })`).
- Fullscreen triangle/quad + fragment shader de ondas topográficas: fBm de simplex,
  isotérmicas (linhas finas) e deslocamento suave por mouse.
- Uniforms: uTime, uMouse, uProgress, uResolution, e as cores do tema passadas como
  vec3: abyss (0.027,0.075,0.094), amber (0.969,0.58,0.114), pacific (0,0.659,0.776).
- `dpr = Math.min(devicePixelRatio, 1.75)`; render em requestAnimationFrame.
- Pausa quando o canvas sai da viewport (IntersectionObserver) e quando
  `prefers-reduced-motion` está ativo (desenha 1 frame e para).
- Se `webgl2` não existir ou o shader falhar: retorna `{ destroy(){}, setMouse(){}, setProgress(){} }`
  e a Hero mostra o fallback CSS. NUNCA deixa a exceção vazar.

## hero.tsx
`export function Hero()`
- `min-h-[100svh]`, grid assimétrico, canvas absoluto atrás + máscara orgânica
  (radial/clip) com um cityscape em gradientes CSS por cima do shader.
- H1 (font-display, clamp(2.75rem,6vw,5.75rem)):
  "Estude na Austrália com um plano *inteligente*, não no improviso."
  (a palavra "inteligente" em itálico do display).
- Sub: "Desde 2016 ajudando brasileiros a escolher o curso certo, entender custos reais e
  desembarcar com suporte de verdade em Sydney, Melbourne, Brisbane e Gold Coast."
- Micro-bar de autoridade: `+1.000 histórias no exterior` • `Desde 2016` •
  `Suporte direto de Brisbane` (mono, hairlines entre os itens).
- CTA primário âmbar magnético: `Montar meu Plano no Chat (2 min)` -> âncora #flight-plan.
  CTA secundário ghost hairline: `Explorar Cidades` -> âncora #cidades.
- Indicador de scroll discreto em mono no rodapé da dobra.
- O H1 e o sub precisam estar no HTML servido (SSR): o shader entra só depois da hidratação.

## Restrições
Sem three.js, sem dependência nova, sem cor crua. Reduced motion sem loop.
