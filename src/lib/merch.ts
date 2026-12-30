import { MerchItem } from '@/types';
import { MERCH_SCRIPT_URL } from './constants';

const MERCH_CACHE_KEY = 'atropina_merch_items_v2';

let inFlightPromise: Promise<MerchItem[]> | null = null;
let memoryCache: MerchItem[] | null = null;

interface RawMerchEntry {
  id?: string;
  name?: string;
  url?: string;
  images?: string[];
}

interface MerchMeta {
  name: string;
  category: string;
  order: number;
}

const KEY_ALIASES: Record<string, string> = {
  'atropina dnexite': 'atropina dnexiste',
};

const MERCH_METADATA: Record<string, MerchMeta> = {
  'atropina dnexiste': { name: 'Camiseta Deus Não Existe', category: 'Camiseta', order: 1 },
  'atropina prego': { name: 'Camiseta Prego em Carne Podre', category: 'Camiseta', order: 2 },
  'atropina poroes': { name: 'Camiseta Porões das Luxúrias', category: 'Camiseta', order: 3 },
  'atropina mangalonga': { name: 'Camiseta Manga Longa', category: 'Manga Longa', order: 4 },
  'atropina moleton': { name: 'Moletom Atropina', category: 'Moletom', order: 5 },
  'chaveiro atropina': { name: 'Chaveiro Atropina', category: 'Acessório', order: 6 },
};

function normalizeKey(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function toTitleCase(value: string): string {
  return value
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function parseGroupKeyAndIndex(rawName: string): { key: string; index: number } {
  const normalized = normalizeKey(rawName);
  const match = normalized.match(/^(.+?)\s+(\d+)$/);
  let key = normalized;
  let index = 0;

  if (match) {
    key = match[1].trim();
    index = parseInt(match[2], 10);
  }

  const canonicalKey = KEY_ALIASES[key] || key;
  return { key: canonicalKey, index };
}

function groupRawMerchEntries(rawList: RawMerchEntry[]): MerchItem[] {
  const groups = new Map<
    string,
    {
      id: string;
      key: string;
      images: Array<{ url: string; index: number; seq: number }>;
    }
  >();

  let seq = 0;

  for (const entry of rawList) {
    if (!entry || typeof entry !== 'object') continue;

    const rawName = typeof entry.name === 'string' ? entry.name.trim() : '';
    const urlsFromArray = Array.isArray(entry.images)
      ? entry.images.filter((u): u is string => typeof u === 'string' && u.trim().length > 0).map((u) => u.trim())
      : [];
    const fallbackUrl = typeof entry.url === 'string' && entry.url.trim().length > 0 ? [entry.url.trim()] : [];
    const entryUrls = urlsFromArray.length > 0 ? urlsFromArray : fallbackUrl;

    if (entryUrls.length === 0) continue;

    // Se veio de uma subpasta (várias imagens no mesmo objeto), mantém como produto próprio
    if (urlsFromArray.length > 1) {
      const folderKey = KEY_ALIASES[normalizeKey(rawName)] || normalizeKey(rawName) || entry.id || `item-${seq}`;
      const existing = groups.get(folderKey);
      if (existing) {
        for (let i = 0; i < urlsFromArray.length; i++) {
          existing.images.push({ url: urlsFromArray[i], index: i + 1, seq: seq++ });
        }
      } else {
        groups.set(folderKey, {
          id: entry.id || folderKey,
          key: folderKey,
          images: urlsFromArray.map((url, idx) => ({ url, index: idx + 1, seq: seq++ })),
        });
      }
      continue;
    }

    const { key, index } = parseGroupKeyAndIndex(rawName || entry.id || `item-${seq}`);
    const existing = groups.get(key);
    const imgUrl = entryUrls[0];

    if (existing) {
      existing.images.push({ url: imgUrl, index, seq: seq++ });
    } else {
      groups.set(key, {
        id: entry.id || key,
        key,
        images: [{ url: imgUrl, index, seq: seq++ }],
      });
    }
  }

  const items: Array<MerchItem & { order: number }> = [];

  for (const group of groups.values()) {
    const sorted = [...group.images].sort((a, b) => {
      if (a.index !== b.index) return a.index - b.index;
      return a.seq - b.seq;
    });

    const uniqueUrls: string[] = [];
    const seen = new Set<string>();
    for (const img of sorted) {
      if (!seen.has(img.url)) {
        seen.add(img.url);
        uniqueUrls.push(img.url);
      }
    }

    if (uniqueUrls.length === 0) continue;

    const meta = MERCH_METADATA[group.key];
    items.push({
      id: group.id,
      name: meta ? meta.name : toTitleCase(group.key),
      category: meta ? meta.category : undefined,
      images: uniqueUrls,
      order: meta ? meta.order : 99,
    });
  }

  return items
    .sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return a.name.localeCompare(b.name, 'pt-BR');
    })
    .map(({ id, name, category, images }) => ({ id, name, category, images }));
}

/**
 * Busca e agrupa os produtos da pasta Merchan_Atropina no Google Drive
 * com deduplicação de requisições em andamento e cache em memória/sessionStorage.
 */
export async function fetchMerchItems(): Promise<MerchItem[]> {
  if (memoryCache && memoryCache.length > 0) {
    return memoryCache;
  }

  if (typeof window !== 'undefined') {
    try {
      const cached = sessionStorage.getItem(MERCH_CACHE_KEY);
      if (cached) {
        const parsed: unknown = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          memoryCache = parsed as MerchItem[];
          return memoryCache;
        }
      }
    } catch {
      // Ignora falhas de sessionStorage (ex: modo privado restrito)
    }
  }

  if (inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = (async () => {
    try {
      const res = await fetch(MERCH_SCRIPT_URL);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data: unknown = await res.json();
      let rawList: RawMerchEntry[] = [];

      if (Array.isArray(data)) {
        rawList = data as RawMerchEntry[];
      } else if (
        data &&
        typeof data === 'object' &&
        'data' in data &&
        Array.isArray((data as { data: unknown }).data)
      ) {
        rawList = (data as { data: RawMerchEntry[] }).data;
      }

      const items = groupRawMerchEntries(rawList);

      if (items.length > 0) {
        memoryCache = items;
        if (typeof window !== 'undefined') {
          try {
            sessionStorage.setItem(MERCH_CACHE_KEY, JSON.stringify(items));
          } catch {
            // Ignora quota de storage
          }
        }
      }

      return items;
    } catch (error) {
      console.error('Falha ao carregar catálogo de merch do Drive:', error);
      return [];
    } finally {
      inFlightPromise = null;
    }
  })();

  return inFlightPromise;
}
