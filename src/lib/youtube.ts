// YouTube data, fetched only at build time. The key never reaches the browser.
// With GOOGLE_API_KEY: every upload and every playlist (YouTube Data API v3).
// Without it: the latest 15 uploads from the public feed, and no playlists.
import { site } from '../data/site';
import { dateLocale, type Lang } from '../i18n';

export interface Video { id: string; title: string; published: string }
export interface Playlist { id: string; title: string; description: string; count: number; cover: string; videos: Video[] }

const KEY = import.meta.env.GOOGLE_API_KEY || process.env.GOOGLE_API_KEY || '';
const API = 'https://www.googleapis.com/youtube/v3';
const UPLOADS = site.youtube.channelId.replace(/^UC/, 'UU');

export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export const formatDate = (iso: string, lang: Lang = 'ha') =>
  iso ? new Intl.DateTimeFormat(dateLocale[lang], { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso)) : '';

async function api(path: string, params: Record<string, string>) {
  const url = new URL(`${API}/${path}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  url.searchParams.set('key', KEY);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`YouTube ${path}: HTTP ${res.status}`);
  return res.json();
}

// Follow nextPageToken until the list ends (50 items per page, 1 quota unit per page).
async function all(path: string, params: Record<string, string>) {
  const items: any[] = [];
  let pageToken = '';
  do {
    const data = await api(path, { ...params, maxResults: '50', ...(pageToken && { pageToken }) });
    items.push(...(data.items ?? []));
    pageToken = data.nextPageToken ?? '';
  } while (pageToken);
  return items;
}

const isPublic = (it: any) => {
  const t = it.snippet?.title;
  return t && t !== 'Private video' && t !== 'Deleted video';
};

async function playlistVideos(playlistId: string): Promise<Video[]> {
  const items = await all('playlistItems', { part: 'snippet,contentDetails', playlistId });
  return items.filter(isPublic).map((it) => ({
    id: it.contentDetails.videoId,
    title: it.snippet.title,
    published: it.contentDetails.videoPublishedAt ?? it.snippet.publishedAt ?? '',
  }));
}

async function fromFeed(): Promise<Video[]> {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtube.channelId}`);
  if (!res.ok) throw new Error(`YouTube feed: HTTP ${res.status}`);
  const xml = await res.text();
  const decode = (s: string) =>
    s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: e.match(/<yt:videoId>([^<]+)/)?.[1] ?? '',
    title: decode(e.match(/<title>([^<]+)/)?.[1] ?? ''),
    published: e.match(/<published>([^<]+)/)?.[1] ?? '',
  })).filter((v) => v.id);
}

async function load(): Promise<{ videos: Video[]; playlists: Playlist[] }> {
  try {
    if (!KEY) {
      console.warn('[youtube] No GOOGLE_API_KEY: using the public feed (latest 15, no playlists).');
      return { videos: await fromFeed(), playlists: [] };
    }
    const videos = (await playlistVideos(UPLOADS)).sort((a, b) => b.published.localeCompare(a.published));
    const lists = await all('playlists', { part: 'snippet,contentDetails', channelId: site.youtube.channelId });
    const playlists: Playlist[] = [];
    for (const p of lists) {
      // One broken playlist must not cost the others.
      const vids = await playlistVideos(p.id).catch((err) => { console.error('[youtube] playlist', p.id, err); return []; });
      if (!vids.length) continue;
      playlists.push({
        id: p.id,
        title: p.snippet.title,
        description: p.snippet.description ?? '',
        count: vids.length,
        cover: thumb(vids[0].id),
        videos: vids,
      });
    }
    return { videos, playlists };
  } catch (err) {
    // Never fail the whole site because YouTube is down: show what the feed gives, or nothing.
    console.error('[youtube]', err);
    try { return { videos: await fromFeed(), playlists: [] }; } catch { return { videos: [], playlists: [] }; }
  }
}

// One fetch per build, shared by every page.
let cache: ReturnType<typeof load> | undefined;
export const getYouTube = () => (cache ??= load());
