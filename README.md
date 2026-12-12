# Anime In Order MCP Server & Agent Skill

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Official Model Context Protocol (MCP) server and Agent Skill for **[Anime In Order](https://animeinorder.com)** — a structured anime watch-order and filler-skip guide database covering 50+ multi-season franchises (Fate, Monogatari, Gundam, Evangelion, Demon Slayer, My Hero Academia, Bleach, Naruto, One Piece, JoJo's Bizarre Adventure, and more).

No API key or account is required. All tools read directly from the public read-only JSON API at `https://animeinorder.com`.

## Features

- **Structured Watch Orders**: Retrieve `recommended` (best first-watch path), `release`, `chronological`, `completionist`, and real medium/route `custom` orders (e.g., Novel Order, Manga Order).
- **Skip & Decision Guidance**: Every entry includes format (`TV`, `MOVIE`, `OVA`, `ONA`, `SPECIAL`), episode count, release year, `optional` flag, `skipReason`, and editorial placement notes.
- **Arc-Level Filler Guides**: Query curated skip/skim/worth-watching verdicts for long-running shonen series instead of raw per-episode tables.
- **Agent Skill Included**: Ships with [`skills/anime-watch-order/SKILL.md`](skills/anime-watch-order/SKILL.md) compatible with ClawHub, SkillsDirectory, Claude Code, Codex, and OpenClaw.

## Quick Start (MCP)

### Claude Desktop / Cursor / Windsurf

Add the following entry to your MCP client configuration (`claude_desktop_config.json`, `.cursor/mcp.json`, etc.):

```json
{
  "mcpServers": {
    "anime-in-order": {
      "command": "npx",
      "args": ["-y", "github:CreamyMagic/anime-in-order-mcp"]
    }
  }
}
```

### Local Build

```bash
git clone https://github.com/CreamyMagic/anime-in-order-mcp.git
cd anime-in-order-mcp
npm install
npm run build
npm start
```

Optional environment variable:

- `ANIME_IN_ORDER_BASE_URL` — defaults to `https://animeinorder.com`.

## Available MCP Tools

### 1. `search_anime_watch_orders`

Search published anime watch-order guides by title or keyword.

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `query` | `string` | `""` | Franchise name or keyword (e.g. `"fate"`, `"monogatari"`, `"bleach"`) |
| `page` | `number` | `1` | Page number |
| `pageSize` | `number` | `10` | Results per page (`1–10`) |

### 2. `get_anime_watch_order`

Retrieve complete watch orders and skip guidance for a franchise slug.

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `slug` | `string` | required | Franchise slug (e.g. `"my-hero-academia"`, `"fate"`, `"evangelion"`) |
| `orderType` | `enum` | `"all"` | `"all"`, `"recommended"`, `"release"`, `"chronological"`, `"completionist"`, or `"custom"` |

### 3. `list_anime_filler_lists`

List all published arc-level filler guides (One Piece, Naruto & Boruto, Bleach, Black Clover, Fairy Tail, My Hero Academia, Dragon Ball Super, etc.). Takes no parameters.

### 4. `get_anime_filler_list`

Retrieve arc-level filler blocks and skip/skim/worth-watching verdicts for a franchise.

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `slug` | `string` | required | Franchise or filler-list slug (e.g. `"one-piece"`, `"naruto"`, `"bleach"`) |

## Public Read-Only REST API

You can also call the underlying read-only JSON endpoints directly without MCP:

- `GET https://animeinorder.com/api/anime/search?q=monogatari&pageSize=5`
- `GET https://animeinorder.com/api/anime/franchises/monogatari`
- `GET https://animeinorder.com/api/anime/filler-lists`
- `GET https://animeinorder.com/api/anime/filler-lists/one-piece`

## Agent Skill

Install or reference the bundled skill at [`skills/anime-watch-order/SKILL.md`](skills/anime-watch-order/SKILL.md).

## Links

- Website: [https://animeinorder.com](https://animeinorder.com)
- MCP & Public API Docs: [https://animeinorder.com/mcp](https://animeinorder.com/mcp)
- Browse All Watch Orders: [https://animeinorder.com/series](https://animeinorder.com/series)
- Filler Skip Guides: [https://animeinorder.com/filler-list](https://animeinorder.com/filler-list)
- LLM Index: [https://animeinorder.com/llms.txt](https://animeinorder.com/llms.txt)

## License

MIT © [Anime In Order](https://animeinorder.com)
