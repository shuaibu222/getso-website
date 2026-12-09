# Progress

## Status (2026-12-09)
- Rebuilt from the 2023 single HTML page to Astro 7. Pushed to main. Not deployed yet.
- Pages: home (hero, facts, biography, latest videos, books, contact), /bidiyo, /bidiyo/[playlist], /littattafai, 404.
- Languages: Hausa `/`, English `/en/`, Arabic `/ar/` (right-to-left). Words in `src/i18n/index.ts`.
- Look: Onest font, bright blue accent (#0071e3 fill, #0066cc text, #3b9bff dark), white/grey like Asyyl RMS, no shadows, squircle corners. System/Light/Dark switch.
- Mobile: own menu button (long line over short, turns into a cross), full-screen menu sheet. Book cards: grey card, blue Read pill + round download button, 2 per row on phones.
- Photos: 1080p frames from his own YouTube lectures, light colour grade (ffmpeg: denoise, slight sharpen, saturation 0.86, warm, soft vignette).

## Key decisions
- Font must have Hausa ɓ ɗ ƙ: most popular fonts fail (see memory). Onest passes.
- Arabic: KFGQPC Hafs (official Uthmanic) for headings only, Noto Naskh Arabic for text. Hafs licence forbids changing the file, so no subsetting (301 KB, Arabic pages only).
- YouTube and Drive are fetched at build time; the key never reaches the browser. No key = latest 15 videos from the feed, no playlists, no books.
- Drive folder holds classic texts he teaches (not his own writings): wording says "books he teaches".
- Daily rebuild: GitHub Action calls a Cloudflare deploy hook.

## Owner to do
- Google Cloud: new key with YouTube Data API v3 + Drive API, restricted to those two. Delete the old key (public in git history).
  The old key has no YouTube API (HTTP 403), so playlists were never tested with real data.
- Cloudflare Pages: connect repo, build `npm run build`, output `dist`, secret `GOOGLE_API_KEY`, make a deploy hook.
- GitHub secret `CF_DEPLOY_HOOK`. Then set the real domain in `src/data/site.ts` (`url`, now getso.pages.dev).
- Send real phone, email, Facebook/Telegram/WhatsApp links (`src/data/site.ts`).
- Arabic and English text need a check by Malam or a native reader. Arabic spelling of "Getso" (غيتسو) to confirm.
