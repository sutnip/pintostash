---
title: "Architecture of a portable web archive"
date: 2026-12-16
lastmod: 2026-12-18
draft: false
pinned: true
summary: "Separating plain CommonMark content, pure CSS, and static site generation for long-term durability."
tags:
  - projects
  - systems
  - guides
  - tech
project: "pintostash"
---

This post validates local Page Bundle images, Markdown tables, code blocks, and automatic linking on the **Projects** page.

![Local workflow diagram from Obsidian to static HTML](schema-flusso.svg)

## Layer separation

| Layer | Format | Future portability |
| :--- | :--- | :--- |
| Content | Plain Markdown + YAML | Complete (engine-agnostic) |
| Styling | Vanilla CSS variables | Complete (zero frameworks) |
| Build | Hugo (pinned binary) | Swappable in a few hours |

## Standard frontmatter

```yaml
---
title: "New system"
date: 2026-12-18
draft: false
pinned: false
tags:
  - systems
  - guides