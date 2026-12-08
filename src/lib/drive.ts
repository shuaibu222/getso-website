// Books from the public Google Drive folder, fetched only at build time.
// The key stays on the build server; the page only gets plain Drive links.
import { site } from '../data/site';

export interface Book { id: string; title: string; view: string; download: string; cover: string }

const KEY = import.meta.env.GOOGLE_API_KEY || process.env.GOOGLE_API_KEY || '';

async function load(): Promise<Book[]> {
  if (!KEY) {
    console.warn('[drive] No GOOGLE_API_KEY: the books page shows "coming soon".');
    return [];
  }
  try {
    const files: any[] = [];
    let pageToken = '';
    do {
      const url = new URL('https://www.googleapis.com/drive/v3/files');
      url.searchParams.set('q', `'${site.driveFolderId}' in parents and trashed = false and mimeType != 'application/vnd.google-apps.folder'`);
      url.searchParams.set('fields', 'nextPageToken, files(id, name)');
      url.searchParams.set('orderBy', 'name');
      url.searchParams.set('pageSize', '100');
      if (pageToken) url.searchParams.set('pageToken', pageToken);
      url.searchParams.set('key', KEY);
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Drive: HTTP ${res.status}`);
      const data = await res.json();
      files.push(...(data.files ?? []));
      pageToken = data.nextPageToken ?? '';
    } while (pageToken);

    return files.map((f) => ({
      id: f.id,
      title: f.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim(),
      view: `https://drive.google.com/file/d/${f.id}/view`,
      download: `https://drive.google.com/uc?export=download&id=${f.id}`,
      cover: `https://drive.google.com/thumbnail?id=${f.id}&sz=w480`,
    }));
  } catch (err) {
    // Never fail the whole site because Drive is down.
    console.error('[drive]', err);
    return [];
  }
}

let cache: Promise<Book[]> | undefined;
export const getBooks = () => (cache ??= load());
