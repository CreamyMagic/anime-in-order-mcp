---
name: anime-watch-order
description: Look up structured anime watch orders (recommended starter path, release order, chronological order, completionist/custom routes) and arc-level filler skip guides using Anime In Order (https://animeinorder.com). Use when a user asks how to watch an anime franchise in order, where movies/OVAs fit, or which filler arcs to skip.
homepage: https://animeinorder.com
license: MIT
tags:
  - anime
  - watch-order
  - filler-list
  - entertainment
  - mcp
---

# Anime Watch Order & Filler Guide Skill

Query curated, editorially verified anime watch orders and arc-level filler skip guides from [Anime In Order](https://animeinorder.com) via MCP or its public read-only JSON API (no API key required).

## When to Use

Activate this skill whenever a user asks:

- "What order should I watch Fate / Monogatari / Evangelion / Gundam / My Hero Academia / Demon Slayer?"
- "Where do the movies or OVAs fit in the watch order?"
- "Should I watch release order or chronological order?"
- "Which filler episodes or arcs can I skip in One Piece / Naruto / Bleach / Black Clover?"
- "Is this spin-off or recap movie skippable?"

## Tools (via `anime-in-order-mcp`)

1. **`search_anime_watch_orders`** — Find the exact franchise slug and summary by title or keyword.
2. **`get_anime_watch_order`** — Fetch all watch order routes (`recommended`, `release`, `chronological`, `completionist`, `custom`), step-by-step entries, optional/skip flags, and editorial notes.
3. **`list_anime_filler_lists`** — List all published arc-level filler skip guides with filler percentages.
4. **`get_anime_filler_list`** — Fetch arc-level filler blocks (`episodeStart`–`episodeEnd`), verdicts (`skip` / `skim` / `worth watching`), and mixed-canon warnings.

## Direct HTTP Fallback (No MCP Required)

All endpoints are public, read-only, and require no authentication:

```bash
# 1. Search franchises
curl -s "https://animeinorder.com/api/anime/search?q=fate&pageSize=5"

# 2. Get watch orders for a franchise slug
curl -s "https://animeinorder.com/api/anime/franchises/fate"

# 3. List all published filler guides
curl -s "https://animeinorder.com/api/anime/filler-lists"

# 4. Get arc-level filler guide for a franchise
curl -s "https://animeinorder.com/api/anime/filler-lists/one-piece"
```

## Response Guidelines

- Lead with the **`recommended`** starter path unless the user specifically asks for release, chronological, or completionist order.
- Call out key decision nodes (e.g. where movies fit, remakes vs originals, skippable recaps/OVAs) using the `optional`, `skipReason`, and `notes` fields.
- For filler lists, highlight `worth watching` exceptions (such as One Piece's G-8 arc or Bleach's Zanpakuto Rebellion) alongside `skip` verdicts.
- Include the canonical guide URL from `franchise.url` or `list.url` so the user can view the visual timeline and artwork on [Anime In Order](https://animeinorder.com).
