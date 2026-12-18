---
title: "Architettura di un archivio web portabile"
date: 2026-12-16
lastmod: 2026-12-18
draft: false
pinned: true
summary: "Separazione tra contenuti CommonMark, CSS puro e generatore statico per garantire durata nel tempo."
tags:
  - progetti
  - sistemi
  - guide
  - tecnologia
project: "pintostash"
---

Questo articolo verifica immagini locali nei Page Bundles, tabelle, blocchi di codice e collegamento automatico nella pagina **Progetti**.

![Schema del flusso locale da Obsidian a HTML statico](schema-flusso.svg)

## Separazione dei livelli

| Livello | Formato | Portabilita futura |
| :--- | :--- | :--- |
| Contenuti | Markdown puro + YAML | Totale (indipendente dal motore) |
| Stile | CSS vanilla con variabili | Totale (zero framework) |
| Build | Hugo (versione fissata) | Sostituibile in poche ore |

## Frontmatter standard

```yaml
---
title: "Nuovo sistema"
date: 2026-12-18
draft: false
pinned: false
tags:
  - sistemi
  - guide
---