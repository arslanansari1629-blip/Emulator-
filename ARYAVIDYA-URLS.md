# AryaVidya — complete URL & content harvest (2026-12-26)

Every publicly reachable URL and page content found on **`stream.aryavidya.cc`** and **`aryavidya.cc`** —
probed directly (`/robots.txt`, `/sitemap.xml`, player, downloader, SPA hash-routes) and via search-index
discovery. Companion catalog: [`ARYAVIDYA.md`](./ARYAVIDYA.md) (76 PW batches) ·
[`aryavidya-catalog.json`](./aryavidya-catalog.json) (now 112 batches incl. Xylem §4 below).

> Boundary unchanged: pages behind the portals' access-key verification task (full catalog enumeration,
> signed HLS streams from `play.php`, downloader extraction) were not bypassed or harvested. Everything
> below rendered publicly without a key.

---

## 1. `https://stream.aryavidya.cc/` — URL inventory

| URL | What it is | Public content |
|---|---|---|
| `/` | SPA home ("AryaVidya") | Donate Batch / ADD your batch · **Today Classes** (favorites; empty state "No Favorite Batches") · **My Study Zone** menu · **Random Batches** (10 random PW cards/load) · View All Batches |
| `/robots.txt` | Robots rules | **Content-signals text only — no User-agent/Disallow rules, no Sitemap line** (verbatim in §3) |
| `/sitemap.xml` | — | **Does not exist** (404) |
| `/play.php` | Video player shell | Bare load (no params) renders the full custom player UI but no stream: "Thank you Everyone ❤️", Loading…/⚠️ Something went wrong, speed 0.5x–6x, Quality (Auto…), Audio Mode (Video + Audio / Audio Only screen-off), Sleep Timer (Off/15/30/45/60/Custom), Timeline ("No slides available", Loading playlist…/attachments…), PW "rays ai" guru widget (AiGuruIcon from pw.live/watch), Document Preview, Join Telegram. Real playback needs batch/video params + key. |
| `/downloader.js/` | **In-Browser Downloader** ("AryaVidya Downloads") | Token expiry countdown (**8759:59:51** ≈ 365 days) · Reset Key · Downloaded Videos list · quotas: **0/5 limits (5 remaining)**, storage **Free: 10 GB** (0–16 KB used when empty) — the downloader *tool* itself is not reproduced here |
| `/#/batches` | All Batches view | 36 PW batch cards on first render — full table in ARYAVIDYA.md §2 |
| `/#/xylem` | **Xylem Courses** (Malayalam) | 36 Xylem batches — full table in §4 below |
| `/#/history` | My History | "Recent lectures, quizzes, tests, and study materials" · 0 Saved Activities · empty-state text |
| Quick Hub (overlay) | Global search | "Type to search batches…" on every page (incl. the 404 page) |
| Any unknown hash-route | SPA 404 | Branded page: **404 NOT FOUND — "We couldn't find the page or resource you are looking for…"** + Quick Hub (probed: `#/my-batches`) |
| Menu (no own route found) | My Batches · Search Batches (Quick Hub overlay) · WhatsApp · Telegram · Donate Batch | External/modal actions from My Study Zone |

## 2. `https://aryavidya.cc/` — URL inventory

| URL | What it is | Public content |
|---|---|---|
| `/` (= `/index.html`, `/index.php`) | Marketing homepage | "Premium Educational Content Delivery Network" by **Arshya** — features, stats (300K+ students, 99.9% uptime, 80% faster, 24/7), benefits, How It Works, FAQ |
| `/robots.txt` | Robots rules | **Allow: `/`, `/index.html`, `/index.php`, `/about.html`, `/amp/`, `/sitemap.xml`** + Sitemap line + Crawl-delay 0 (Googlebot/Bingbot) — verbatim in §3 |
| `/sitemap.xml` | Sitemap | 4 URLs (lastmod 2026-10-18): `/` daily 1.0 · `/about.html` weekly 0.8 · `/amp/` daily 0.8 · `/app-maintain.html` monthly 0.4 |
| `/about.html` | Founder story | "About Arshya — Founder & Developer of AryaVidya" (mission, edge-caching rationale, student-first quotes) |
| `/amp/` | Mobile landing | "# AryaVidya — 🔥 Open Now 🔥" → stream portal. Title: *Educational Resource Platform \| Mobile Optimized* |
| `/app-maintain.html` | Status/gateway fallback | "All Systems Fully Operational — AryaVidya Portal Gateway" (ISP-routing fallback page; links: Launch Stream Portal, Main Website, About/Mission). Title: *System Status & Portal Access* |

### External / support URLs seen
- PW CDN thumbnails: `static.pw.live/5eb393ee95fab7468a79d189/…` and
  `d2bps9p1kiy4ka.cloudfront.net/5eb393ee95fab7468a79d189/…` (PW org id `5eb393ee95fab7468a79d189`)
- Player AI icon: `pw.live/watch/static/media/AiGuruIcon.44436f4a1c98a99e5b0e4070df7532b8.svg`
- Third-party API-marketplace listing documenting `play.php` parameters (public): anything.notte.cc —
  params include `page_url, video_url, video_id, batch_id, subject_id, topic_id, subject_slug, topic_slug,
  video_key, urlType, subject_id_original, wait_seconds, check_stream` (+ camelCase variants). Parameter
  *names* only — no resolver reproduced here.

## 3. robots.txt — verbatim

### `stream.aryavidya.cc/robots.txt`
```
# As a condition of accessing this website, you agree to abide by the following
# content signals:

# (a)  If a content-signal = yes, you may collect content for the corresponding
#      use.
# (b)  If a content-signal = no, you may not collect content for the
#      corresponding use.
# (c)  If the website operator does not include a content signal for a
#      corresponding use, the website operator neither grants nor restricts
#      permission via content signal with respect to the corresponding use.

# The content signals and their meanings are:

# search:   building a search index and providing search results (e.g., returning
#           hyperlinks and short excerpts from your website's contents). Search does not
#           include providing AI-generated search summaries.
# ai-input: inputting content into one or more AI models (e.g., retrieval
#           augmented generation, grounding, or other real-time taking of content for
#           generative AI search answers).
# ai-train: training or fine-tuning AI models.

# ANY RESTRICTIONS EXPRESSED VIA CONTENT SIGNALS ARE EXPRESS RESERVATIONS OF
# RIGHTS UNDER ARTICLE 4 OF THE EUROPEAN UNION DIRECTIVE 2019/790 ON COPYRIGHT
# AND RELATED RIGHTS IN THE DIGITAL SINGLE MARKET.
```
→ i.e. a Cloudflare-style content-signals notice with **no per-signal grant/deny lines, no crawl rules, no sitemap pointer**.

### `aryavidya.cc/robots.txt`
```
# robots.txt for AryaVidya.cc
User-agent: *
Allow: /
Allow: /index.html
Allow: /index.php
Allow: /about.html
Allow: /amp/
Allow: /sitemap.xml

# Sitemap location
Sitemap: https://aryavidya.cc/sitemap.xml

# Crawl-delay for major search engines
User-agent: Googlebot
Crawl-delay: 0
Allow: /

User-agent: Bingbot
Crawl-delay: 0
Allow: /

User-agent: Applebot
Allow: /

User-agent: DuckDuckBot
Allow: /
```

### `aryavidya.cc/sitemap.xml` (parsed)
| URL | lastmod | changefreq | priority |
|---|---|---|---|
| https://aryavidya.cc/ | 2026-10-18 | daily | 1.0 |
| https://aryavidya.cc/about.html | 2026-10-18 | weekly | 0.8 |
| https://aryavidya.cc/amp/ | 2026-10-18 | daily | 0.8 |
| https://aryavidya.cc/app-maintain.html | 2026-10-18 | monthly | 0.4 |

## 4. Xylem Courses — `stream.aryavidya.cc/#/xylem` (36 Malayalam batches)

Xylem Learning (Kerala) batches hosted in the same PW catalog. Medium is Malayalam unless noted.

| # | Batch | Medium | Category | For / subtitle | Price |
|---|---|---|---|---|---|
| 1 | XPL - NEET 2.0 [2026] | Malayalam | NEET | Targeted Crash Batch for NEET 2026 Aspirants | ₹6,786 |
| 2 | KINGS XI - NEET STATE [2027] | Malayalam | NEET | Targeted batch for Plus One NEET 2028 Aspirants | ₹19,285 |
| 3 | KINGS XI - NEET CBSE [2027] | Malayalam | NEET | Targeted batch for Class 11 CBSE NEET 2028 Aspirants | ₹19,285 |
| 4 | SUPER KINGS - NEET STATE [2027] | Malayalam | NEET | Targeted batch for Plus Two NEET 2027 Aspirants | ₹24,999 |
| 5 | SUPER KINGS - NEET CBSE [2027] | Malayalam | NEET | Targeted batch for Class 12 CBSE NEET 2027 Aspirants | ₹24,999 |
| 6 | DHEERA NEET [2027] | Malayalam | NEET | Targeted batch for NEET 2027 Repeaters | ₹28,570 |
| 7 | PHOENIX NEET [2027] | Malayalam | NEET | Targeted Batch for NEET 2026 Repeaters & Re-repeaters | ₹28,570 |
| 8 | KINGS XI - JEE STATE [2027] | Malayalam | IIT-JEE | Targeted batch for Plus One JEE 2028 Aspirants | ₹19,285 |
| 9 | KINGS XI - JEE CBSE [2027] | Malayalam | IIT-JEE | Targeted batch for Class 11 CBSE JEE 2028 Aspirants | ₹19,285 |
| 10 | SUPER KINGS - JEE STATE [2027] | Malayalam | IIT-JEE | Targeted batch for Plus Two JEE 2027 Aspirants | ₹24,999 |
| 11 | SUPER KINGS - JEE CBSE [2027] | Malayalam | IIT-JEE | Targeted batch for Class 12 CBSE JEE 2027 Aspirants | ₹24,999 |
| 12 | DHEERA JEE [2027] | Malayalam | IIT-JEE | Targeted batch for JEE 2027 Repeaters | ₹28,570 |
| 13 | FOCUS UPSC 26-27 | Malayalam | UPSC | Targeted Batch for UPSC Aspirants | ₹69,999 |
| 14 | LMRP - JEE PHASE 2 [2026] | Malayalam | IIT-JEE | Targeted batch for JEE Main Phase 2 2026 Aspirants | ₹5,058 |
| 15 | ENGLISH EDGE | Malayalam | Banking | Targeted Batch for Banking Aspirants | ₹5,000 |
| 16 | UPSC 2027 - ONLINE DEMO BATCH [FREE] | Malayalam | UPSC | Targeted Batch for UPSC Aspirants | Free |
| 17 | SSC CGL REGULAR BATCH | Malayalam | SSC | Targeted Batch for SSC CGL Aspirants | ₹9,000 |
| 18 | SSC CHSL TIER 1 BATCH | Malayalam | SSC | Targeted Batch for SSC CHSL Aspirants) | ₹6,000 |
| 19 | RRB ALP CBT 1 BATCH | Malayalam | Railway | Targeted Batch for RRB ALP Aspirants | ₹6,000 |
| 20 | SSC CGL TIER 1 CRASH BATCH | Malayalam | SSC | Targeted Batch for SSC CGL Aspirants | ₹3,000 |
| 21 | SSC CGL PYQ CRASH BATCH | Malayalam | SSC | Targeted Batch for SSC CGL Aspirants | ₹2,000 |
| 22 | SBI PO & CLERK BATCH | Malayalam | Banking | Targeted Batch for SBI PO & CLERK Aspirants | ₹10,000 |
| 23 | GENERAL PSC FOUNDATION BATCH 4.0 | Malayalam | KPSC | Targeted Batch for KPSC Aspirants | ₹2,999 |
| 24 | FIRE AND RESCUE OFFICER SPECIAL TOPIC | Malayalam | KPSC | Targeted Batch for KPSC Aspirants | ₹1,799 |
| 25 | M.E.M BATCH 2.0 | Malayalam | KPSC | Targeted Batch for KPSC Aspirants | ₹1,599 |
| 26 | CPO/WCPO SPECIAL TOPIC BATCH [RECORDED] | Malayalam | KPSC | Targeted Batch for KPSC Aspirants | ₹1,599 |
| 27 | CIVIL EXCISE OFFICER SPECIAL TOPIC [RECORDED] | Malayalam | KPSC | Targeted Batch for KPSC Aspirants | ₹1,599 |
| 28 | COMPANY BOARD LGS CRASH BATCH | Malayalam | KPSC | Targeted Batch for KPSC Aspirants | ₹1,999 |
| 29 | NEET - ENDGAME [2026] | Malayalam | NEET | Targeted Online Crash Batch For NEET 2026 Aspirants | ₹5,713 |
| 30 | DEGREE PRELIMS BATCH [RECORDED] | Malayalam | KPSC | Targeted Batch for PSC Aspirants | ₹2,999 |
| 31 | CA INTER MAR26 - JAN27 ONLINE COM | Malayalam | CA | Targeted batch for CA INTERMEDIATE Aspirants | ₹59,472 |
| 32 | MALAYALAM OPTIONAL BATCH 2026-27 DEMO [FREE] | Malayalam | UPSC | Targeted Batch for UPSC Aspirants | Free |
| 33 | FOCUS UPSC 2.0 [2026-2027] | Malayalam | UPSC | Targeted Batch for UPSC Aspirants | ₹69,999 |
| 34 | UPSC 2027 - ONLINE DEMO BATCH 2.0 [FREE] | Bilingual | UPSC | Targeted Batch for UPSC Aspirants | Free |
| 35 | XYLEM SCHOOL IAS LEVEL 1 DEMO BATCH [FREE] | Malayalam | UPSC | Targeted Batch for Junior UPSC Aspirants | Free |
| 36 | XYLEM SCHOOL IAS LEVEL 2 DEMO BATCH [FREE] | Malayalam | UPSC | Targeted Batch for Junior UPSC Aspirants | Free |

## 5. Totals

| Item | Count |
|---|---|
| Public URLs inventoried (both domains, incl. routes/files above) | 15+ |
| PW batches in ARYAVIDYA.md (§2 + §3) | 76 |
| Xylem batches (§4) | 36 |
| **Unique named batches across the AryaVidya capture** | **112** |
| Sitemaps | aryavidya.cc: yes (4 URLs) · stream subdomain: none |
| Player/downloader internals | documented as pages/UI only — streams & downloading not reproduced |
