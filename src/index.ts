#!/usr/bin/env node

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const BASE_URL = (
  process.env.ANIME_IN_ORDER_BASE_URL || 'https://animeinorder.com'
).replace(/\/+$/, '');
const API_KEY = (process.env.ANIME_IN_ORDER_API_KEY || '').trim();
const REQUEST_TIMEOUT_MS = 15_000;

type ApiEnvelope<T> = {
  code?: number;
  message?: string;
  data?: T;
};

async function fetchJson<T>(
  path: string,
  options: { requireAuth?: boolean } = {}
): Promise<T> {
  if (options.requireAuth && !API_KEY) {
    throw new Error(
      'ANIME_IN_ORDER_API_KEY is not set. Request an API key at https://animeinorder.com/mcp'
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'User-Agent': 'anime-in-order-mcp/1.0.0 (+https://animeinorder.com)',
    };
    if (API_KEY) {
      headers.Authorization = `Bearer ${API_KEY}`;
    }

    const response = await fetch(`${BASE_URL}${path}`, {
      headers,
      signal: controller.signal,
    });

    const body = (await response.json().catch(() => null)) as ApiEnvelope<T> | null;
    if (!response.ok || (body && typeof body.code === 'number' && body.code !== 0)) {
      const errMsg = body?.message || `HTTP ${response.status}`;
      throw new Error(`Anime In Order API error (${path}): ${errMsg}`);
    }

    if (!body || body.data === undefined) {
      throw new Error(`Unexpected empty response from ${path}`);
    }

    return body.data;
  } finally {
    clearTimeout(timer);
  }
}

function normalizeSlug(input: string, suffix: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/[^/]+\//, '')
    .replace(/^\/+|\/+$/g, '')
    .replace(new RegExp(`${suffix}$`), '')
    .replace(/\s+/g, '-');
}

const server = new McpServer({
  name: 'anime-in-order-mcp',
  version: '1.0.0',
});

server.tool(
  'search_anime_watch_orders',
  'Search Anime In Order (https://animeinorder.com) for published anime franchise watch-order guides by title or keyword.',
  {
    query: z
      .string()
      .default('')
      .describe(
        'Anime franchise name or keyword (e.g. "fate", "monogatari", "demon slayer", "one piece"). Leave empty to list popular guides.'
      ),
    page: z.number().int().min(1).default(1).describe('Page number (default 1).'),
    pageSize: z
      .number()
      .int()
      .min(1)
      .max(10)
      .default(10)
      .describe('Results per page (1-10, default 10).'),
  },
  async ({ query, page, pageSize }) => {
    const params = new URLSearchParams({
      q: query,
      page: String(page),
      pageSize: String(pageSize),
    });
    const data = await fetchJson<Record<string, unknown>>(
      `/api/anime/search?${params.toString()}`
    );

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              source: `${BASE_URL}/series`,
              query,
              ...data,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.tool(
  'get_anime_watch_order',
  'Get the complete watch order for an anime franchise from Anime In Order, including recommended starter paths, release order, chronological order, completionist/custom routes, optional/skippable flags, and editorial notes. Requires ANIME_IN_ORDER_API_KEY.',
  {
    slug: z
      .string()
      .min(1)
      .describe(
        'Franchise slug (e.g. "fate", "monogatari", "demon-slayer", "my-hero-academia", "evangelion"). Use search_anime_watch_orders first if unsure.'
      ),
    orderType: z
      .enum(['all', 'recommended', 'release', 'chronological', 'completionist', 'custom'])
      .default('all')
      .describe('Filter to a specific watch order type, or "all" to return every available route.'),
  },
  async ({ slug, orderType }) => {
    const cleanSlug = normalizeSlug(slug, '-watch-order');
    const data = await fetchJson<{
      franchise: Record<string, unknown>;
      orders: Array<{ type?: string } & Record<string, unknown>>;
    }>(`/api/anime/franchises/${encodeURIComponent(cleanSlug)}`, {
      requireAuth: true,
    });

    const filteredOrders =
      orderType === 'all'
        ? data.orders
        : data.orders.filter((order) => order.type === orderType);

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              franchise: data.franchise,
              orderTypeFilter: orderType,
              orders: filteredOrders,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.tool(
  'list_anime_filler_lists',
  'List all published arc-level anime filler skip guides available on Anime In Order. Requires ANIME_IN_ORDER_API_KEY.',
  {},
  async () => {
    const data = await fetchJson<Record<string, unknown>>('/api/anime/filler-lists', {
      requireAuth: true,
    });

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              source: `${BASE_URL}/filler-list`,
              ...data,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.tool(
  'get_anime_filler_list',
  'Get an arc-level anime filler skip guide from Anime In Order, with episode ranges, skip/skim/worth-watching verdicts, mixed-episode warnings, and companion watch-order link. Requires ANIME_IN_ORDER_API_KEY.',
  {
    slug: z
      .string()
      .min(1)
      .describe(
        'Franchise or filler-list slug (e.g. "one-piece", "naruto", "bleach", "black-clover", "my-hero-academia", "fairy-tail", "dragon-ball-super").'
      ),
  },
  async ({ slug }) => {
    const cleanSlug = normalizeSlug(slug, '-filler-list');
    const data = await fetchJson<Record<string, unknown>>(
      `/api/anime/filler-lists/${encodeURIComponent(cleanSlug)}`,
      { requireAuth: true }
    );

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(data, null, 2),
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error('Fatal error in anime-in-order-mcp:', error);
  process.exit(1);
});
