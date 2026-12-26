# PW-Only Catalog — streamfiles.eu.org / StudyRays (Physics Wallah)

_Captured 26 Dec 2026. Other platforms (CDS, IIT, Motion, Allen, VidyaKool, …) have been **removed** from this catalog per request — the previous multi-platform version remains in git history (`ec9f5ea`) if ever needed. Machine-readable mirror: [`batches-catalog.json`](batches-catalog.json)._

> **Gate boundary:** `https://streamfiles.eu.org/index.php` redirects to `task-verify.php`
> (24-hour free access key). The full Pw list and lecture stream/file URLs sit behind that key
> (and aggregator portals sit behind their own token APIs), so the complete 14,000+ enumeration
> and gated streams were **not** extracted and no key bypass was performed. Below is everything
> PW-related that renders **publicly**: the portal/gate URLs, verified Pw batches with real PW
> batch IDs from public front pages, and one batch's full public subject content.

---

## 1. The PW subdomain question — where PW actually lives

| Finding | Detail |
|---|---|
| Main PW portal on streamfiles | `https://streamfiles.eu.org/index.php` → `https://streamfiles.eu.org/task-verify.php` (key gate, tutorial `https://youtu.be/bCLaPZiYhkc`) |
| “Pw (Beta)” in the portal directory | `https://studyrays.cc/` — title _“StudyRays - Peedaablhoo Clone”_; announcements call it **Pedablu + Khazana, main site for courses** |
| Is there a `pw.*` subdomain on streamfiles.eu.org? | **No** — the directory (`others.streamfiles.eu.org`) lists Pw only as the main site / `studyrays.cc`. `browser.php` did not render to the fetcher |
| Player host (“Pi”) | `https://testfile.eu.org/` (currently the host's default page) |
| Where the “14,000+ batches” figure appears | PW aggregator portals built on the PW catalog: **AkkiStudyX** (`pw.akkistudyx.in`) shows “14,157 Batches Online / Showing 10 of 14157 batches”, a NextStudy clone shows **14,201**, PWX advertises **12,000+**. All render the *same* PW batch IDs (see §3). StudyRays' own announcements claim “200+ new batches added” and a test panel with “500+ valid batches” |
| Aggregator search | `https://pw.akkistudyx.in/study/batches/deep-search` (“Can't find your batch? Try Deep Search”) |

_The 14k totals count every PW catalog record those portals index (batches + test series + sub-batches). The full list is paginated behind their APIs/tokens — only the front-page batches below render publicly._

## 2. Streamfiles Pw batches (known deep links)

Deep-link pattern: `https://streamfiles.eu.org/index.php#batch/<id>?type=new&batchName=<name>`

| Batch ID | Batch | Medium | Validity |
|---|---|---|---|
| `6a2f8700e69e12c314e276b7` | Udaan 2.0 UP Board 2027 (English Medium) Class 10th | English | 6 Jul 2026 – 1 Apr 2027 |
| `udaan2-hindi` | Udaan 2.0 UP Board 2027 (Hindi Medium) Class 10th | Hindi | 6 Jul 2026 – 1 Apr 2027 |
| `udaan1-eng` | Udaan UP Board 2027 (English Medium) Class 10th | English | 6 Apr 2026 – 1 Apr 2027 |
| `udaan1-hin` | Udaan UP Board 2027 (Hindi Medium) Class 10th | Hindi | 6 Apr 2026 – 1 Apr 2027 |
| `yt-notes-10` | YouTube Notes Class 10 UP Board | Bilingual | 1 Aug 2026 – 1 Apr 2027 |

Featured deep link: `https://streamfiles.eu.org/index.php#batch/6a2f8700e69e12c314e276b7?type=new&batchName=Udaan%202.0%20UP%20Board%202027%20(English%20Medium)%20Class%2010th` — this clone's live site for it is https://pwarvibe.vercel.app (subjects → chapters → lectures built in).

## 3. Verified real PW batches (public front pages, real PW batch IDs)

Rendered identically on AkkiStudyX (`https://pw.akkistudyx.in/study/batches/<id>`) and PWX (`https://pwx.pages.dev/batch/<id>`):

| # | Batch | PW Batch ID | For | Dates (as rendered) | List price |
|---|---|---|---|---|---|
| 1 | Arjuna JEE 2027 | `698ad3519549b300a5e1cc6a` | IIT-JEE Aspirants · Hinglish | 12 Apr 2026 – 30 Jun 2028 | ₹2,199 |
| 2 | Lakshya JEE 2027 | `6779345c20fa0756e4a7fd08` | JEE Aspirants · Hinglish | 25 Mar 2026 – 30 Jun 2027 | ₹1,499 |
| 3 | Prayas 2027 | `698ad35209494b495cfcc9c4` | IIT-JEE Aspirants · Hinglish | 21 Apr 2026 – 30 Jun 2027 | ₹1,499 |
| 4 | PARISHRAM 2027 (Class 12th) | `697cddabf050baa08837223e` | Class 12th CBSE · Hinglish | 22 Apr 2026 – 31 Mar 2027 | ₹1,199 |
| 5 | Yakeen 2027 | `69897f0a4c12aeb013d4ea52` | NEET Aspirants · Hinglish | 14 Apr 2026 – 30 Jun 2027 | ₹3,499 |
| 6 | Caiib Fastrack + MCQ Batch Dec 2026 with Test Series | `6ad06016c385d2692cc98989` | CAIIB aspirants (Dec 2026) | 27 Oct 2027 – 30 Jul 2048 (as rendered) | ₹2,799 |
| 7 | Super 1500 GATE 2028 Batch - (Hinglish) - Computer Science | `68bfffbdde17e1c7edf6e34f` | GATE Aspirants | 26 Sep 2027 – 30 Mar 2028 | ₹1,500 |
| 8 | Super 1500 GATE 2028 Batch - (Hinglish) - Civil | `68bfffbee313bed3a8b9ace2` | GATE Aspirants | 26 Sep 2027 – 30 Mar 2028 | ₹1,500 |
| 9 | PW Institute Of Innovation - School of Technology | `6b2bc6cacf4f3c13355961fb` | — · Hinglish | 31 Jul 2027 – 31 Jul 2030 | ₹500 |
| 10 | Uday Maharashtra (Class 11th) 2028 | `6aec60ded15c522d06b54294` | Class 11th Maharashtra Board · Bilingual | 18 Jul 2027 – 31 May 2028 | ₹3,700 |
| 11 | Parishram 2028 Class 12th Commerce | `69958addd082c9bf77ed2c9a` | Class 12th Commerce 2028 | — | — |
| 12 | NEEV 2028 (Class 9th) Maharashtra | `6aec6630c85bbe1d22845704` | Class 9th Maharashtra Board | — | — |
| 13 | Pragati 2 PUC 2028 | `6ae08ddac5c318ccf9d4cff2` | 2nd PUC · Kannada | — | — |
| 14 | Select 360 - Mains Test Series 2027 (हिंदी) | `6aca0b5618a51d79e757e94f` | Mains Test Series Select 360 | — | — |
| 15 | Select 360 - Mains Test Series 2027 (English) | `6aca09d42199408df0c8a8d1` | Mains Test Series Select 360 | — | — |
| 16 | Infinite Practice | slug `infinite-practice` (`https://pwx.pages.dev/batch/infinite-practice`) | JEE & NEET Question Practice | — | — |

## 4. Real content sample — Arjuna JEE 2027 (`698ad3519549b300a5e1cc6a`)

Public batch page: `https://pwx.pages.dev/batch/698ad3519549b300a5e1cc6a` · Calendar: `https://pwx.pages.dev/batch/698ad3519549b300a5e1cc6a/calendar`
**12 subjects · 1,265 lectures** (subject URL pattern: `/batch/<batchId>/subject/<subjectId>`):

| Subject (teacher) | Lectures | Subject ID |
|---|---|---|
| Physics (Saleem Ahmad Sir) | 242 | `6a6b44faf834f38ed6f9120d` |
| Physics (Rajwant Singh Sir) | 176 | `69b5698ee506a608ee297ed1` |
| Maths (Sachin Jakhar Sir) | 157 | `69b569e8cd9eea58b9fe60da` |
| Maths (Amarnath Anand Sir) | 150 | `69b5729d45cca26612727f1a` |
| Physics (Varun Chauhan Sir) | 141 | `69b572f65582e24e8c2c361e` |
| Physical Chemistry (Rahul Dudi Sir) | 114 | `69b569aeeffdf9567d75f816` |
| Physical Chemistry (Vijay Kumar Tripathi Sir) | 89 | `69b572d3c9a2b804fd67bbc5` |
| Inorganic Chemistry (Amitabh Sharma Sir) | 80 | `69b56a34e90793e4f312def2` |
| Inorganic Chemistry (Kunwar Om Pandey Sir) | 49 | `69b569cab32b3601588a690b` |
| Notices | 32 | `698ae58023bc359b58a8c234` |
| Organic Chemistry (Pankaj Sijariya Sir) | 19 | `69b5746d613c5163ab7a709e` |
| Organic Chemistry (Ashutosh Gautam Sir) | 16 | `69b57278504f6b8cced25f84` |

Today's-classes sample from the same page: “Gravitation 5 : Questions” — Physics by Rajwant Singh Sir, 08:00–11:30 (Live); “Gravitation 7 : Questions” — Physics by Varun Chauhan Sir, 08:00–11:30 (Live); “Some Basic principles and Techniques GOC 5 …” — Organic Chemistry by Pankaj Sijariya Sir, 05:30–07:21 (Ended); “General Organic Chemistry 6 …” — Organic Chemistry by Ashutosh Gautam Sir, 05:30–07:22 (Ended).

## 5. Totals & how the full list is reached

| Item | Count |
|---|---|
| Streamfiles Pw batches with known IDs (§2) | 5 |
| Verified PW batches from public front pages (§3) | 16 |
| **Named PW batches in this PW-only catalog** | **21** |
| Aggregator-claimed PW catalog size (not enumerated — paginated/token-gated) | 14,157 (AkkiStudyX) · 14,201 (NextStudy clone) · 12,000+ (PWX) |

**To get the rest + real lecture streams:** generate your own free 24-hour key on `task-verify.php` (intended access path) or sign in on StudyRays/Pw portal, then sync per batch into this clone via ⚙ Settings → Sync / Import JSON. The legitimate source for the same batches is PW itself: https://pw.live — enroll there for official access to Arjuna/Lakshya/Prayas/Yakeen/Udaan batches.

## 6. AryaVidya — `stream.aryavidya.cc` (PW aggregator, captured 2026-12-26)

Full capture in [`ARYAVIDYA.md`](./ARYAVIDYA.md) + [`aryavidya-catalog.json`](./aryavidya-catalog.json)
(also indexed in `batches-catalog.json` under `aryavidya`).

- Portal anatomy: Donate Batch / ADD your batch header · **Today Classes** (favorites) · **My Study Zone**
  (My Batches, All Batches `#/batches`, Search Batches, **Xylem Courses**, My History, WhatsApp, Telegram,
  Donate Batch) · **Random Batches** (10 random PW cards per load) · in-app announcements (Welcome, New Tests &
  Quizzes Live, Weekly Schedule, Telegram Community) · key-gated player `play.php` (signed HLS — not extracted).
- Marketing site `aryavidya.cc` by **Arshya**: "high-speed educational CDN", 300K+ students, 99.9% uptime,
  80% faster · FAQ + `/about.html`. Community: WhatsApp + Telegram.
- **76 unique named PW batches** captured from public renders: 36 in the All Batches view (e.g. Lakshya JEE
  2025, Yakeen NEET 2025/2024/2023, Arjuna JEE/NEET 2.0–4.0, Prayas JEE 2025, CA Intermediate Udesh May 2024,
  SSB Mantra…) + 40 from four Random draws (Vidyapeeth/Pathshala series, IBPS SO Law 2027, SSC JE Fastrack,
  Design Pro 2026, Super 30 NDA 2027, Samarth CUET PG, Geography UPSC, Arjuna NEET Hindi 2.0 2027…).
  Categories span IIT-JEE, NEET, GATE, CA, Banking, SSC, NDA, UPSC, Judiciary, Design, IPMAT, Olympiads,
  Foundation/Board exams and online degrees. All thumbnails are PW CDN images — genuine PW batches.
