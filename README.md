# Anime In Order MCP Server & Agent Skill

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Official Model Context Protocol (MCP) server and Agent Skill for **[Anime In Order](https://animeinorder.com)** — a structured anime watch-order and filler-skip guide database covering 50+ multi-season franchises (Fate, Monogatari, Gundam, Evangelion, Demon Slayer, My Hero Academia, Bleach, Naruto, One Piece, JoJo's Bizarre Adventure, and more).

## API Key Access

API keys are issued by application to ensure data reliability and prevent abuse:

- Request an API key at **[https://animeinorder.com/mcp](https://animeinorder.com/mcp)**
- `search_anime_watch_orders` is public; detailed watch-order and filler-list endpoints require `ANIME_IN_ORDER_API_KEY`.

## Quick Start (MCP)

### Claude Desktop / Cursor / Windsurf

Add the following entry to your MCP client configuration (`claude_desktop_config.json`, `.cursor/mcp.json`, etc.):

```json
{
  "mcpServers": {
    "anime-in-order": {
      "command": "npx",
      "args": ["-y", "github:CreamyMagic/anime-in-order-mcp"],
      "env": {
        "ANIME_IN_ORDER_API_KEY": "sk_your_approved_api_key"
      }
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
ANIME_IN_ORDER_API_KEY=sk_your_approved_api_key npm start
```

Environment variables:

- `ANIME_IN_ORDER_API_KEY` — required for `get_anime_watch_order`, `list_anime_filler_lists`, and `get_anime_filler_list`. Request one at [https://animeinorder.com/mcp](https://animeinorder.com/mcp).
- `ANIME_IN_ORDER_BASE_URL` — optional, defaults to `https://animeinorder.com`.

## Available MCP Tools

1. **`search_anime_watch_orders`** (`query`, `page`, `pageSize`) — Search published anime watch-order guides (public).
2. **`get_anime_watch_order`** (`slug`, `orderType`) — Retrieve complete watch orders and skip guidance (requires API key).
3. **`list_anime_filler_lists`** — List all published arc-level filler guides (requires API key).
4. **`get_anime_filler_list`** (`slug`) — Retrieve arc-level filler blocks and skip/skim/worth-watching verdicts (requires API key).

## Agent Skill

Install or reference the bundled skill at [`skills/anime-watch-order/SKILL.md`](skills/anime-watch-order/SKILL.md).

## Links

- Website: [https://animeinorder.com](https://animeinorder.com)
- MCP Docs & API Key Application: [https://animeinorder.com/mcp](https://animeinorder.com/mcp)
- Browse All Watch Orders: [https://animeinorder.com/series](https://animeinorder.com/series)
- Filler Skip Guides: [https://animeinorder.com/filler-list](https://animeinorder.com/filler-list)
- LLM Index: [https://animeinorder.com/llms.txt](https://animeinorder.com/llms.txt)

## License

MIT © [Anime In Order](https://animeinorder.com)
