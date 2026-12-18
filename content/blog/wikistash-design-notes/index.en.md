---
title: "WikiStash design notes: offline reading lists without lock-in"
date: 2026-12-14
lastmod: 2026-12-14
draft: false
pinned: false
summary: "English-only technical log testing untranslated page behavior when switching to Italian."
tags:
  - projects
  - tech
project: "wikistash"
---

This article exists **only in English**. Try clicking the dimmed `IT` flag in the top-right corner: you should remain on this exact page while a dismissible Italian banner explains that no Italian translation exists yet.

## Why archive reading lists locally

Online reading lists are convenient until an API changes or an account gets locked. Exporting saved Wikipedia articles into clean local HTML preserves both readability and offline access.

> Technical aside: OAuth 2.0 with PKCE lets a desktop CLI authenticate cleanly without embedding static client secrets in open-source code.

## Storage constraints

- Every exported article must open directly in any browser without a local web server.
- Filenames must stay deterministic so repeated syncs update cleanly without duplicates.