# Roadmap — Inclusão coerente de Perth (project2)
Pilar 3 · Escopo de project2.md; critérios e decisões em prd-project2.md.

## F0 — Diagnóstico e alinhamento
- [x] Auditar planejamento original, catálogo, mapa e fluxo de destino.
- [x] Registrar ausência de justificativa e criar PRD coerente.
- Gates: original limita quatro cidades; ausência reproduzida no código, sem justificativa registrada.

## F1 — Contrato compartilhado
- [x] Adicionar ficha Perth/PER, tipo, lookup, índice e coordenadas.
- [x] Preservar destinos e regras de recomendação existentes.
- Gates: testes confirmam cinco destinos; Perth 1.09 provisório, AUD 8252–11378; recomendações anteriores preservadas.

## F2 — Explorador
- [x] Adicionar nó oeste, legendas e painel com três trilhas.
- [x] Conferir CTA de pré-seleção e apresentação em desktop/mobile.
- Gates: Playwright confirma mapa, três trilhas, CTA e dossiê; mobile 390×844 sem overflow horizontal.

## F3 — Fluxo completo
- [x] Atualizar aliases de URL, enum de leads e metadados de destinos.
- [x] Verificar chat, dossiê, resumo e WhatsApp com Perth.
- Gates: aliases cobertos em testes; schema real aceita Perth/rejeita atlantis; formulário real concluído, mensagem e PNG com Perth/PER. Envio externo não executado.

## F4 — Regressão e entrega
- [x] Rodar testes, percorrer formulário real e inspecionar screenshots.
- [x] Conferir log de build e preparar alterações para o commit de entrega.
- Gates: 26/26 testes; build OK 04:17:10 UTC; zero page errors; screenshots desktop/mobile e PNG inspecionados. Índice provisório declarado, sem promessa de suporte local.

Monitor indisponível: etapa pulada conforme plan.md. Próximo projeto não iniciado automaticamente.
