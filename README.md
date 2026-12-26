# StudyRays Clone — Emulator

**🔴 Live site: https://pwarvibe.vercel.app** (Vercel project `pwarvibe`, production deployment `dpl_C7WxyKownnEvnVsSfidX8jQrXV5B`)

**📚 PW-only catalog:** [`BATCHES.md`](BATCHES.md) + [`batches-catalog.json`](batches-catalog.json) — other platforms removed; PW only. Streamfiles' Pw portal is the main `index.php` gate + **Pw (Beta) = https://studyrays.cc** (no `pw.*` subdomain on streamfiles). The “14,000+ batches” figure comes from PW aggregator portals (AkkiStudyX “14,157 Batches Online”, NextStudy clone 14,201, PWX 12,000+) rendering identical real PW batch IDs — 16 verified front-page PW batches with IDs/dates/prices are listed, plus a full public content sample (Arjuna JEE 2027: 12 subjects, 1,265 lectures). The full 14k enumeration and lecture streams sit behind the 24-hour key (`task-verify.php`) / aggregator token APIs, so gated streams were not extracted — load them via the site's ⚙ Settings → Sync (with your own key) or Import JSON. Official source for the same batches: https://pw.live

A full clone of the **streamfiles.eu.org / StudyRays** batch-viewer site, rebuilt
in this repository for the batch you linked:

> **Udaan 2.0 UP Board 2027 (English Medium) Class 10th**
> `https://streamfiles.eu.org/index.php#batch/6a2f8700e69e12c314e276b7?type=new&batchName=Udaan%202.0%20UP%20Board%202027%20(English%20Medium)%20Class%2010th`

```
Access-Key Gate (task-verify.php replica, 24h key)
        │
Batches home ──► Batch page (#batch/<id>) ──► Subjects ──► Chapters ──► Lectures
        │                                                              │
        └────────────── Search / Continue Watching ──────────────────┘
                                                              Player (MP4/HLS/YouTube)
                                                              + Notes / DPP / Test tabs
```

## What's cloned / included

| Original-site piece | Clone |
|---|---|
| `task-verify.php` gate — *"Generate a free access key … next 24 hours"*, *"Please use Google Chrome"*, tutorial video (`youtu.be/bCLaPZiYhkc`), **StudyRays Official** announcements | ✅ Same gate screen (`#gate`), key stored 24h in `localStorage`, announcements feed |
| `#batch/<id>?type=new&batchName=…` deep links | ✅ Router parses the exact original URL format (`#batch/6a2f8700…`) |
| Batch listing ("Select your batch…", *Start Learning*) | ✅ Home with all Udaan batches (English/Hindi, 1.0/2.0, YouTube Notes) |
| Subjects → Topics → Content flow, `subjects.php?course_id=` style pages | ✅ Subject cards → chapter accordions → lecture list |
| Lecture player, notes/DPP/test material per chapter | ✅ Player page with Video/Notes/DPP/Test tabs, prev/next, up-next |
| — | ✅ Global search (press `/`), Continue Watching, per-lecture ✓ progress, dark/light theme, PWA manifest |

**Built-in catalogue** (`data.js` → expanded in `app.js`): full UPMSP/NCERT
Class 10 English-Medium syllabus — **7 subjects, 98 chapters, 490 lectures**
(Mathematics, Science, Social Science, English, Hindi, Sanskrit, Computer/IT),
each chapter with 2 concept lectures, notes, DPP and chapter test.

## ▶ Run it

```bash
npm start          # node server.js → http://localhost:3000  (binds 0.0.0.0:$PORT)
```

No dependencies, no build step. Open it, generate the (local, free) access key
or click *"Open the batch directly"*, and you're in the batch.

## ⬇ Adding the real lecture videos (Sync / Import)

The original site's lecture URLs sit behind its 24-hour access-key gate, so no
clone can scrape them without your key. This clone is wired to load them the
moment you supply them — in your browser, saved on your device:

1. **⚙ Settings → Sync from original site** — enter the API base
   (`https://streamfiles.eu.org`), Batch ID
   (`6a2f8700e69e12c314e276b7`, pre-filled), your access key if needed, and an
   optional CORS-proxy prefix. It probes the site's JSON endpoints
   (`api.php?batch_id=…&type=new`, `api/batch/<id>`, `subjects.php?course_id=…`, …),
   normalises the response, and every lecture with a stream URL then plays in
   the built-in player (MP4, HLS `.m3u8` via hls.js, or YouTube embed).
2. **Import JSON** — paste/upload a catalogue file:
   ```json
   { "subjects": [{ "name": "Mathematics",
       "chapters": [{ "title": "Real Numbers",
         "lectures": [{ "title": "Lecture 1", "type": "video",
                        "src": "https://…/video.m3u8", "duration": "32:10" }] }] }] }
   ```
   Field aliases accepted: `topics/videos/contents`, `url/video_url/file_url/stream_url/link`.
3. **⬇ Export catalogue** downloads the current catalogue as JSON (per-batch backup/share).

> Set a lecture's `type` to `notes`/`dpp`/`test` with a PDF `src` and it opens
> from the Notes/DPP tabs as the original file.

## 🚀 Deploy (Vercel)

This repo is a plain static site (`vercel.json` rewrites everything to
`index.html` for hash-routing). Push to GitHub with Vercel connected and it
deploys as-is — Framework Preset: **Other**, no build command. If you forked
this branch, the same files serve identically from any static host.

## Files

| File | Purpose |
|---|---|
| `index.html` | Shell: access-key gate, header/search, settings & player modals |
| `style.css` | Dark StudyRays-style theme (+ light mode) |
| `data.js` | Batch metadata, full subject/chapter syllabus, announcements |
| `app.js` | Router, views (home/batch/subject/watch/continue), player, search, progress, sync/import/export engine |
| `server.js` | Zero-dep static server for local preview |
| `vercel.json`, `manifest.webmanifest`, `icon.svg` | Hosting / PWA assets |

## Notes & honesty

- Lecture entries ship as a **complete structural skeleton** (correct
  syllabus, naming, types, durations) with empty `src`, because the source URLs
  are behind the original site's access-key gate. Use Sync/Import above with a
  key you legitimately generated to populate real streams.
- Progress, keys, settings and imported catalogues persist in `localStorage`
  (`sr_*` keys) on each user's device — nothing is sent anywhere except the
  API base *you* configure in Settings.
- Batch facts (subjects/medium/validity 6 Jul 2026 – 1 Apr 2027) match the
  public Udaan 2.0 UP Board 2027 listings.
