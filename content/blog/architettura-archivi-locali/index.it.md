---
title: "Architettura di un sistema di pubblicazione a bassa inerzia"
date: 2026-12-13
lastmod: 2026-12-14
draft: false
summary: "Esempio dimostrativo con diagramma locale nel Page Bundle, tabella comparativa e blocco di codice."
tags:
  - progetti
  - sistemi
  - guide
  - tecnologia
project: "pintostash"
---

Questo articolo di prova verifica il rendering di immagini locali nei Page Bundle, tabelle Markdown, sintassi del codice e collegamento automatico alla pagina `Progetti`.

![Schema del flusso da Obsidian a sito statico Hugo](schema-flusso.svg)

### Confronto dei componenti

| Livello | Strumento | Portabilita nel lungo periodo |
| :--- | :--- | :--- |
| Sorgenti | Markdown puro + YAML | Massima (testo semplice) |
| Generatore | Hugo (eseguibile fissato) | Sostituibile senza migrare i testi |
| Distribuzione | GitHub Pages / HTML statico | Spostabile su qualsiasi host |

### Esempio di frontmatter minimale

```yaml
---
title: "Titolo articolo"
date: 2026-12-14
draft: false
tags:
  - sistemi
  - guide
---
```

Rimuovendo la spunta da draft nelle Properties di Obsidian e sincronizzando con Git, la pipeline genera le versioni HTML e aggiorna automaticamente entrambi i feed RSS.