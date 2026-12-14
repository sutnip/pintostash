---
title: "Architecture of a low-inertia publishing system"
date: 2026-12-13
lastmod: 2026-12-14
draft: false
summary: "Demo article showcasing a local Page Bundle diagram, Markdown table, and syntax-highlighted code."
tags:
  - projects
  - systems
  - guides
  - tech
project: "pintostash"
---

This demo post tests local Page Bundle images, Markdown tables, syntax highlighting, and automatic linking to the `Projects` page.

![Workflow diagram from Obsidian to Hugo static site](schema-flusso.svg)

### Component breakdown

| Layer | Tool | Long-term portability |
| :--- | :--- | :--- |
| Source files | Plain Markdown + YAML | Maximum (plain text) |
| Generator | Hugo (pinned binary) | Swappable without migrating posts |
| Hosting | GitHub Pages / static HTML | Movable to any static host |

### Minimal frontmatter example

```yaml
---
title: "Post title"
date: 2026-12-14
draft: false
tags:
  - systems
  - guides
---
```

Unchecking draft inside Obsidian Properties and syncing via Git triggers the pipeline, compiling static HTML and updating both RSS feeds automatically.