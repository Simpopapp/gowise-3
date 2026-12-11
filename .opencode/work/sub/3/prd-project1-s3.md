# prd-project1-s3 — COMO (recorte F3)
Arquivo que você DONA: src/components/manifesto.tsx
`export function Manifesto()`

- Bloco `section-light` (fundo sand, texto on-light) com muito respiro editorial.
- Pin/parallax suave só em >=1024px e sem reduced motion (gsap ScrollTrigger + matchMedia).
- **Bloco A — A Visão do Fundador (Thiago Deoti):**
  - Citação em destaque (font-display): "Saí do Brasil aos 23 anos com uma mala e 6 meses
    de inglês. Construí empresa na Austrália e no Canadá. Hoje aplico 13 anos de estrada
    para que você não cometa os erros que custam caro."
  - Retrato: **NÃO gerar foto de pessoa real.** Monte um quadro editorial com monograma
    "TD" em display, hairlines âmbar, e a legenda discreta
    "slot para foto real do cliente".
  - Selos de transparência (chips mono): Inglês (ELICOS) · Cursos Técnicos (VET/Colleges) ·
    Universidades · Orientação de Visto & Acomodação.
- **Bloco B — Suporte em Solo Australiano (Zé na Austrália):**
  - Card vertical 9:16 com loop mudo simulado por gradiente/grain animado + badge
    "vídeo real do Zé" e botão de som (desmuta quando houver mídia real; sem mídia,
    mostra o quadro com grão de filme).
  - Menção: "Foco total na Austrália — com consultoria sob medida também para Canadá,
    Nova Zelândia e EUA."
- Nada de biografia inventada: use exatamente os fatos do planejamento (desde 2016,
  +1.000 estudantes, +25 países, 13 anos de vivência internacional, Brisbane QLD).

## Restrições
Sem dependência nova (gsap já instalado). Sem cor crua. Contraste 4.5:1 no texto de leitura.
