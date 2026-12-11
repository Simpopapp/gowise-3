# prd-project1-s4 — COMO (recorte F4)
Arquivos que você DONA:
  src/components/australia-map.tsx  src/components/city-explorer.tsx

## australia-map.tsx
`export function AustraliaMap({ active, onSelect }: { active: AusCity; onSelect: (c: AusCity) => void })`
- SVG autoral, viewBox "0 0 1000 900", contorno da Austrália simplificado (path próprio,
  sem copiar shapefile), preenchimento em glass + hairline.
- Nós luminosos nas 4 cidades usando as coordenadas de CITY_BY_ID (@/lib/flight-plan/cities):
  `x`/`y` já vêm prontos. Cada nó: círculo âmbar pulsante + label mono com IATA.
- Arco de voo GRU→BNE animado por stroke-dashoffset, com um glifo de aeronave no arco.
- Nós são `<button>` acessíveis (aria-label "Selecionar Sydney", focus-visible âmbar).
- Trocar cidade: transição suave de highlight; sem lib nova.

## city-explorer.tsx
`export function CityExplorer()`
- Idêntico à âncora `id="cidades"`. Grid: mapa 60% / painel 40% (empilha no mobile).
- Painel tático da cidade ativa: headline, vibe, detail (tudo de CITY_BY_ID), custo `$..$$$`.
- Tabs rápidas `Inglês (ELICOS)` | `Colleges (VET)` | `Universidades` mostrando
  `elicos` / `vet` / `higherEd` da cidade ativa.
- Micro-CTA contextual: `Pré-selecionar [Cidade] no meu Plano →` que chama
  `preselectCity(id)` de useFlightPlan() (@/lib/flight-plan/store) e depois
  rola suavemente até `#flight-plan`.
- Estado da cidade ativa é local do componente (useState), inicial 'brisbane'.

## Restrições
Sem dependência nova, sem globo 3D, sem cor crua. Use os dados de CITY_BY_ID — não
duplique as copys.
