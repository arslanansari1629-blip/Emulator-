# AryaVidya — stream.aryavidya.cc (full public capture, 2026-12-26)

Another **PW aggregator portal** (same PW catalog as StudyRays/PWX/AkkiStudyX — every batch below is a
Physics Wallah batch; card art is served from PW's own CDN `static.pw.live` / `d2bps9p1kiy4ka.cloudfront.net`
under PW org `5eb393ee95fab7468a79d189`). Captured from **publicly rendered pages only**: the home page
(= 10 *random* batches per load, resampled 4× below) and the **All Batches** view (`#/batches`, 36 cards on
first render). Like the other portals, the player (`play.php`) serves signed, expiring HLS streams behind an
access-key verification task — those streams/keys were **not** extracted (same boundary as the rest of this repo).

Machine-readable mirror: [`aryavidya-catalog.json`](./aryavidya-catalog.json) · Also indexed in
[`batches-catalog.json`](./batches-catalog.json) under `aryavidya`.

---

## 1. The streaming portal — `https://stream.aryavidya.cc/` ("AryaVidya")

### Layout / navigation
- Header: **Donate Batch** · **ADD your batch**
- **Today Classes** — "No Favorite Batches / Add your batches to show events" (favorites-driven schedule)
- **My Study Zone** menu: My Batches · **All Batches** (`#/batches`) · Search Batches · **Xylem Courses** ·
  My History · WhatsApp · Telegram · Donate Batch
- **Random Batches** — 10 randomly drawn PW batch cards per load (name, medium, category, subtitle, price,
  PW CDN thumbnail) + **View All Batches** button
- Access-key system like the other clones: key-reset confirmation says *"You will need to complete the
  verification task again"* — full catalog/player sit behind that task.
- Player page: `play.php` (signed HLS resolve; third-party tooling reports DRM-flagged, expiring stream URLs).

### Announcements (in-app notice panel)
| # | Title | Body |
|---|---|---|
| 1 | Welcome to AryaVidya! 🎓 | Explore all batch repositories, live test series, DPP quizzes, and study resources. |
| 2 | New Tests & Quizzes Live 📝 | Attempt daily practice tests and chapter quizzes on the Test Portal. |
| 3 | Weekly Schedule Updated 📅 | Check the timetable for scheduled classes, revisions, and upcoming doubts sessions. |
| 4 | Join our Telegram Community ✈️ | Connect with fellow students for doubts, study material, and instant updates. |

### Categories seen across the 76 batches
IIT-JEE · NEET · FOUNDATION · PRE_FOUNDATION · BOARD_EXAM · SCHOOL_PREPARATION · OLYMPIAD · GATE · CA ·
CA_OFFLINE · Banking · SSC OFFLINE · AE/JE · NDA · UP Exams · Judiciary · Design · UPSC · IPMAT · CUET PG ·
CUET_PG · ONLINE_DEGREES

---

## 2. All Batches view — `#/batches` (36 cards, first render)

| # | Batch | Medium | Category | For / subtitle | Price |
|---|---|---|---|---|---|
| 1 | Lakshya JEE 2025 | Hinglish | IIT-JEE | For JEE 2025 Aspirants | ₹5,300 |
| 2 | Yakeen Hindi 2023 | Hindi | NEET | For Dropper NEET 2023 | ₹3,000 |
| 3 | NSEC | Hinglish | OLYMPIAD | Targeted For Class 10th - 12th Students | Free |
| 4 | Class 11th JEE One shot (ARJUNA JEE YT) | Hinglish | IIT-JEE | Arjuna JEE YT | Free |
| 5 | IOQM Booster Batch 2024 | Hinglish | OLYMPIAD | For IOQM 2024 Aspirants | ₹999 |
| 6 | Arjuna JEE 2.0 2024 | Hinglish | IIT-JEE | FOR JEE 2025 | ₹4,800 |
| 7 | Prayas JEE 2025 | Hinglish | IIT-JEE | For JEE 2025 | ₹5,300 |
| 8 | 11th to 12th Bridge Course (Science) | Hinglish | SCHOOL_PREPARATION | Class 12th Science Students | Free |
| 9 | Yakeen 2023 | Hinglish | NEET | For Dropper NEET 2023 | ₹3,300 |
| 10 | Class 11th NEET One shot (ARJUNA NEET YT) | Hinglish | NEET | ARJUNA NEET YT | Free |
| 11 | Eklavya Maharashtra 2.0 | Bilingual | FOUNDATION | Targeted batch for class 12 Maharashtra board students | Free |
| 12 | NEET Maharevision | Hinglish | NEET | For NEET 2023 | Free |
| 13 | Arjuna JEE 3.0 2023 | Hinglish | IIT-JEE | For 11th student IIT JEE Mains and Advance 2024. | ₹4,000 |
| 14 | CA Intermediate Udesh Regular Group 1 May 2024 | Hinglish | CA | CA Intermediate Udesh Regular Group 1 | ₹15,000 |
| 15 | Arjuna JEE 2.0 2023 | Hinglish | IIT-JEE | For 11th student IIT JEE Mains and Advance 2024. | ₹4,000 |
| 16 | Prayas 2023 | Hinglish | IIT-JEE | Dropper IIT JEE Mains and Advance 2023. | ₹5,000 |
| 17 | Yakeen NEET 2.0 2025 | Hinglish | NEET | Targeted Batch for NEET 2025 Aspirants | ₹5,300 |
| 18 | Yakeen NEET 2025 | Hinglish | NEET | For NEET 2025 | ₹5,300 |
| 19 | Yakeen NEET 3.0 2025 | Hinglish | NEET | For NEET 2025 | ₹4,900 |
| 20 | Vidyapeeth 12-AN222EA 2024 | Hinglish | NEET | Target for NEET 2025 | Free |
| 21 | Champs 2024 | Hinglish | PRE_FOUNDATION | For Class 6th students | ₹2,000 |
| 22 | Vidyapeeth - Class 10th 2024 (12-UFA51EA) | Hinglish | BOARD_EXAM | For Class 10th | Free |
| 23 | NEET Ultimate Crash Course 2.0 2024 | Hinglish | NEET | Targeted batch for NEET 2024 Students | ₹3,000 |
| 24 | Lakshya JEE 2.0 2025 | Hinglish | IIT-JEE | For JEE 2025 Aspirants | ₹4,999 |
| 25 | Yakeen NEET 2024 | Hinglish | NEET | FOR NEET 2024 | ₹4,800 |
| 26 | Junoon 2024 | Hinglish | PRE_FOUNDATION | For Class 7th Students | ₹2,000 |
| 27 | IPMAT ACE | Hinglish | IPMAT | Free Batch for IPMAT 2025 aspirants | Free |
| 28 | Lakshya NEET YT | Hinglish | NEET | Class 12th Batch for NEET Aspirants | Free |
| 29 | Yakeen NEET Hindi 3.0 2024 | Hindi | NEET | For NEET Aspirants | ₹3,500 |
| 30 | Arjuna NEET 3.0 2023 | Hinglish | NEET | For 11th NEET 2024 | ₹4,000 |
| 31 | JEE Advanced Q&A (JEE Challengers by PW) | Hinglish | IIT-JEE | Targeted For JEE Advanced 2024 | Free |
| 32 | NCERT Line by Line (YAKEEN YT) | Hinglish | NEET | Yakeen YT | Free |
| 33 | Arjuna NEET 4.0 2024 | Hinglish | NEET | For NEET Aspirants | ₹4,200 |
| 34 | Arjuna NEET Fastrack 2024 | Hinglish | NEET | For Neet 2025 | ₹3,600 |
| 35 | Vidyapeeth 38-LN201EA | Hinglish | NEET | — | Free |
| 36 | SSB Mantra | Hinglish | NDA | For Targeting SSB Interviews | ₹2,499 |

## 3. Random Batches samples (home page draws 10 per load — 4 captures = 40 more)

**Sample A**
| Batch | Medium | Category | For / subtitle | Price |
|---|---|---|---|---|
| Vidyapeeth 20-AN121EA | English | NEET | — | Free |
| IBPS SO LAW OFFICER FOUNDATION BATCH 2027 | Hinglish | Judiciary | Integrated Prelims, Mains and Interview Batch | ₹6,999 |
| SSC JE 2026 Fastrack (Paper 1+2) Batch - Civil | Hinglish | AE/JE | Targeted Batch for SSC JE Aspirants | ₹1,699 |
| PW-SAT-Online 16-May 11th JEE | English | IIT-JEE | For Class 11th | Free |
| Arjuna NEET Hindi 2.0 2027 | Hindi | NEET | for neet aspirants only | ₹5,200 |
| Vidyapeeth 16-LJ101EA 2025 | Hinglish | IIT-JEE | Target for JEE Mains/ Advance 2026 | Free |
| Pathshala P73-NF22EA 2026 | Hinglish | FOUNDATION | Class 9th | Free |
| M.Com Degree Program | English | ONLINE_DEGREES | Only counselling is free for this batch | Free |
| UP Police SI 2 Star Daroga 2.0 Live Batch 2025 | Hinglish | UP Exams | UP Police SI 2 Star Daroga | Free |
| Samarth 3.0 2026: Computer Science | Hinglish | CUET_PG | Targeted Batch for CUET PG 2026 | ₹6,000 |

**Sample B** (search-indexed home render)
| Batch | Medium | Category | For / subtitle | Price |
|---|---|---|---|---|
| Vidyapeeth 18-UP101EA 2024 | Hinglish | PRE FOUNDATION | Class 8th | Free |
| Yogya - Banking Exam Support Program | Hinglish | Banking | — | Free |
| Vidyapeeth 23-AJ301EA 2026 | Hinglish | IIT-JEE | Target for JEE Mains/ Advance 2028 | Free |
| Vidyapeeth 64-PJ201MM 2026 | Hinglish | IIT-JEE | MIP Doubt + Test | Free |
| PRYSSFG0745031126H12 | Hinglish | SSC OFFLINE | Targeted Batch for SSC Aspirants | Free |
| Vidyapeeth 12-UF153EA 2025 | Hinglish | FOUNDATION | Class 10th | Free |
| Vidyapeeth 13-LJ101MA 2025 | Hinglish | IIT-JEE | — | Free |
| GATE 2023- Instrumentation Engineering | Hinglish | GATE | Targeted Batch for GATE Aspirants | Free |
| Vidyapeeth 49-AN101EA 2026 | Hinglish | NEET | Target for NEET 2028 | Free |
| Vidyapeeth 20-YN601EH 2025 | Hindi | NEET | Target for NEET 2026 | Free |

**Sample C**
| Batch | Medium | Category | For / subtitle | Price |
|---|---|---|---|---|
| Arjuna 2.0 HS Bangla (Sem 2) 2026 | Bangla | SCHOOL_PREPARATION | Targeted batch for Bangla 11th boards | Free |
| LAXMI NAGAR-CA INTER BRIDGE BATCH SEP 2026 | Hinglish | CA_OFFLINE | Targeted Batch for CA Intermediate Aspirants | Free |
| Vidyapeeth 11-LJE05MA 2024 | Hinglish | IIT-JEE | Target for JEE Mains/ Advance 2025 | Free |
| Vidyapeeth 88-YN401MA 2026 | Hinglish | NEET | Target for NEET 2027 | Free |
| SBI PO 2023 | Hinglish | Banking | BANKING ASPIRANTS | Free |
| Vidyapeeth 41-AJ202MA 2025 | Hinglish | IIT-JEE | Target for JEE Mains/ Advance 2027 | Free |
| Vidyapeeth 27-AJ222MA 2025 | Hinglish | IIT-JEE | Target for JEE Mains/ Advance 2027 | Free |
| PW-SAT-Online 6th-June 12th JEE | English | IIT-JEE | For Class 12th | Free |
| Design Pro 2026 Batch | Hinglish | DESIGN | Targeted Batch for NIFT, NID, UCEED & other Design Exams | ₹25,000 |
| Vidyapeeth 47-AN531MA 2025 | Hinglish | NEET | Target for NEET 2027 | Free |

**Sample D**
| Batch | Medium | Category | For / subtitle | Price |
|---|---|---|---|---|
| Vidyapeeth 32-AJ302MA 2024 | Bilingual | IIT-JEE | — | Free |
| Vidyapeeth 26-YN201MR 2024 | Bilingual | NEET | Target for NEET 2025 | Free |
| Vidyapeeth 17-YN221MM 2026 | Hinglish | NEET | MIP Doubt + Test | Free |
| Pathshala P63-NF11EA 2026 | Hinglish | FOUNDATION | CLASS 9 | Free |
| Vidyapeeth 44-NF101EA | Hinglish | BOARD EXAM | FOR 9TH CLASS | Free |
| Super 30 NDA (I) Offline 2027 | Hinglish | NDA | — | ₹10,000 |
| Samarth 2.0 2026: General MBA | Hinglish | CUET PG | Targeted Batch for CUET PG 2026 | ₹6,000 |
| Pathshala AN21PM 2026 | Hinglish | NEET | 11th NEET | Free |
| Geography 2026 Optional Test Series (Hinglish) | Hinglish | UPSC | Optional Select 360 | ₹3,000 |
| Vidyapeeth 20-AJ121MA | Hinglish | IIT-JEE | Target for JEE 2025 | Free |

## 4. The main site — `https://aryavidya.cc/` ("AryaVidya — Premium Educational Content Delivery Network")

- Founded/developed by **Arshya** (full-stack developer): story page [`/about.html`](https://aryavidya.cc/about.html)
  ("Meet Arshya… founded AryaVidya to provide fast, reliable educational resources").
- Pitch: high-speed educational CDN — ultra-low-latency edge delivery, organized study materials/notes,
  distraction-free clean UI, works on mobile/tablet/laptop/desktop, regular updates, high uptime.
- Stats: **300K+ students supported · 99.9% uptime · 80% faster loading · 24/7 instant access**.
- Sections: Why Choose AryaVidya (6 feature cards) · Key Benefits · How AryaVidya Works
  (1️⃣ Access "Open Now" → 2️⃣ Browse Materials → 3️⃣ Start Learning) · FAQ (what it is / who built it /
  who can use it / speed / devices) · About the Developer.
- Community channels linked from the portal: **WhatsApp + Telegram** ("official channels", batch updates,
  notes and class alerts).

## 5. Totals & boundaries

| Item | Count |
|---|---|
| All Batches view cards captured (§2) | 36 |
| Random-sample cards captured, 4 draws (§3) | 40 |
| **Unique named PW batches in this AryaVidya capture** | **76** |
| Full portal catalog | Same gated PW universe as the other aggregators (~14k claimed) — paginated behind its access-key task; not enumerated keylessly |

Notes:
- Card thumbnails are PW CDN images (`static.pw.live/5eb393ee95fab7468a79d189/…` and
  `d2bps9p1kiy4ka.cloudfront.net/5eb393ee95fab7468a79d189/…`) — i.e. these are genuine PW batches, matching the
  PW-only scope of this repo.
- Batch *IDs* and lecture streams are only exposed after the portal's verification task; per repo policy they
  were not extracted. Our own PW Batch Explorer (`#/pw-batches` on pwarvibe.vercel.app) can hold the full
  catalog JSON if loaded via paste/file/your own API session.
- Third-party evidence of the mechanism (public): `play.php` resolves to signed, expiring, DRM-flagged HLS
  URLs (see repo notes on aggregator player pages); stream proxying/bypass tooling exists elsewhere but is
  **not** reproduced here.
- **Full URL inventory** (robots.txt verbatim ×2, sitemap, `play.php`, `/downloader.js/`, `#/xylem` 36 Malayalam
  batches, `#/history`, SPA 404): see [`ARYAVIDYA-URLS.md`](./ARYAVIDYA-URLS.md). AryaVidya capture total is now
  **112 unique named batches** (76 above + 36 Xylem).
