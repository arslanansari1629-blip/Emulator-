# StudyRays / streamfiles.eu.org — Complete Batch, URL & Content Catalog

_Captured 26 Dec 2026 from the network's **publicly rendered** pages (main gate, portal directory, and each portal's course listing). Machine-readable mirror: [`batches-catalog.json`](batches-catalog.json)._

> **Access boundary (honest note):** `https://streamfiles.eu.org/index.php` redirects to
> `task-verify.php` — the 24-hour access-key gate. The main Pw batch list and every lecture's
> stream/file URLs sit **behind that key**, so they are not publicly enumerable and were **not**
> extracted here (no key bypass was performed). Everything below is what the network renders
> without a key: portal listings, batch names, subject/lecture counts, and public topic URLs.
> To load real lecture streams into *your* clone, use the site's ⚙ Settings → Sync with a key
> you generated yourself, or Import JSON (see README).

---

## 1. Main site & gate

| URL | What it is |
|---|---|
| `https://streamfiles.eu.org/index.php` | Main entry → redirects to the access-key gate |
| `https://streamfiles.eu.org/task-verify.php` | Gate: “Generate a free access key … next 24 hours”, Chrome notice, tutorial `https://youtu.be/bCLaPZiYhkc`, StudyRays Official announcements |
| `https://streamfiles.eu.org/index.php#batch/6a2f8700e69e12c314e276b7?type=new&batchName=Udaan%202.0%20UP%20Board%202027%20(English%20Medium)%20Class%2010th` | Deep link format for Pw batches (the batch cloned in this repo) |
| `https://studyrays.cc/` | Pw (Beta) main portal (JS app; list loads behind the key) |
| `https://studyrays.cc/nt` | StudyRays CDN landing (“Fastest CDN for institutes”) |
| `https://testfile.eu.org/` | Video-player host (“Pi”) — currently serving the host's default page (IP-changed notice) |
| `https://cutt.ly/studyrays` | Official Telegram (linked from the portal directory) |

**Known Pw batches on the main portal** (public PW listings; deep-link pattern above):

| Batch ID | Batch | Medium | Validity |
|---|---|---|---|
| `6a2f8700e69e12c314e276b7` | Udaan 2.0 UP Board 2027 (English Medium) Class 10th | English | 6 Jul 2026 – 1 Apr 2027 |
| `udaan2-hindi` | Udaan 2.0 UP Board 2027 (Hindi Medium) Class 10th | Hindi | 6 Jul 2026 – 1 Apr 2027 |
| `udaan1-eng` | Udaan UP Board 2027 (English Medium) Class 10th | English | 6 Apr 2026 – 1 Apr 2027 |
| `udaan1-hin` | Udaan UP Board 2027 (Hindi Medium) Class 10th | Hindi | 6 Apr 2026 – 1 Apr 2027 |
| `yt-notes-10` | YouTube Notes Class 10 UP Board | Bilingual | 1 Aug 2026 – 1 Apr 2027 |

_The full Pw catalog (hundreds of batches) is only rendered after key generation on `task-verify.php`; it cannot be listed from outside the gate._

---

## 2. Portal directory — `https://others.streamfiles.eu.org/`

| Portal | URL | Capture status |
|---|---|---|
| Pw (Beta) | `https://studyrays.cc/` | JS shell only |
| Allen | `https://others.streamfiles.eu.org/allen/` | ✔ listed below |
| Unacademy | `https://uc.streamfiles.eu.org/index.php` | fetch failed at capture |
| Apni Kaksha | `https://others.streamfiles.eu.org/apni-kaksha/index.php` | HTTP 500 at capture |
| IIT School | `https://others.streamfiles.eu.org/iit/` | ✔ listed below |
| Motion Learning | `https://others.streamfiles.eu.org/motion/` | ✔ listed below (deepest data) |
| CareerWill | `https://others.streamfiles.eu.org/cw/` | HTTP 500 at capture |
| KGS | `https://others.streamfiles.eu.org/kgs/` | HTTP 500 at capture |
| Next Toppers | `https://others.streamfiles.eu.org/nt/` | HTTP 500 at capture (indexed sample below) |
| Vidyakul | `https://others.streamfiles.eu.org/vidyakul/` | HTTP 500 at capture (indexed sample below) |
| KD Live | `https://others.streamfiles.eu.org/kdlive/` | HTTP 500 at capture |
| Education Baba | `https://others.streamfiles.eu.org/educationbaba/` | HTTP 500 at capture |

---

## 3. CDS Journey — `https://cds.streamfiles.eu.org/` (16 batches)

| # | Batch | Exam | Subjects | Lectures |
|---|---|---|---|---|
| 1 | Alpha MATH Batch (CDS-1 2026) | CDS | 1 | 96 |
| 2 | Alpha OTA Batch (CDS-1 2026) | CDS | 18 | 255 |
| 3 | Bravo GAT Batch (NDA-1 2026) | NDA | 17 | 239 |
| 4 | Bravo MATH Batch (NDA-1 2026) | NDA | 2 | 119 |
| 5 | CAPF Paper 1 + Paper 2 Delta Batch (CAPF 2026) | CAPF | 16 | 212 |
| 6 | CAPF Paper 1 + Paper 2 Delta batch (CAPF 2026) | CAPF | 21 | 280 |
| 7 | CAPF Paper 2 Delta batch (CAPF 2026) | CAPF | 9 | 103 |
| 8 | ECHO BATCH (AFCAT 2 2026) | AFCAT | 9 | 60 |
| 9 | FOXTROT BATCH (AFCAT 2 2026) | AFCAT | 6 | 30 |
| 10 | GOLF MATH BATCH (CDS-2 2026) | CDS | 1 | 17 |
| 11 | GOLF OTA BATCH (CDS-2 2026) | CDS | 8 | 36 |
| 12 | HOTEL BATCH (NDA-2 2026) | NDA | 10 | 55 |
| 13 | Xray batch | Legacy | 1 | 339 |
| 14 | yankee batch | Legacy | 1 | 66 |
| 15 | zulu maths | Legacy | 1 | 91 |
| 16 | zulu ota | CDS | 1 | 233 |

All are labelled “FREE” on the portal. Total shown: **2,231 lectures across 122 subject-slots**.

## 4. IIT School — `https://others.streamfiles.eu.org/iit/` (12 batches)

| # | Batch | Tagline |
|---|---|---|
| 1 | Batch 11 | Foundation for Excellence |
| 2 | JEE Advance Rankers Batch (JA - 2024) | Advanced Program |
| 3 | Vijay 2.0 PCM (Class 11) | Class 11 Specialized |
| 4 | Star Batch (11th) | Rankers Program |
| 5 | Safalta Batch (11th) | Rankers Program |
| 6 | Dropper Test Series JEE - 2025 (Mains & Adv) | Expert Preparation |
| 7 | Weekly Quiz Contest Class 11th&12th | Test Your Knowledge |
| 8 | Vijeta 4.0 ( Class 12th) | 12th Program |
| 9 | JA Rankers Batch ( 2025 ) | Rankers Program |
| 10 | Vijeta Silver Batch (PCM) | Class 12th batch |
| 11 | Vishesh 4.0 PCM (Class Dropper) | Dropper Program |
| 12 | Test Series (Class 11) | Comprehensive Assessments |

## 5. Motion Learning — `https://others.streamfiles.eu.org/motion/` (5 courses, with deep URLs)

| # | Course | Subjects (portal header) | URL |
|---|---|---|---|
| 1 | Aarambh Batch | 15 | `https://others.streamfiles.eu.org/motion/subjects.php?course_id=213` |
| 2 | Lakshya Batch | 14 | `https://others.streamfiles.eu.org/motion/subjects.php?course_id=214` |
| 3 | Jee 12 English | 6 | `https://others.streamfiles.eu.org/motion/subjects.php?course_id=13` |
| 4 | Star Batch Dropper | 5 | `https://others.streamfiles.eu.org/motion/subjects.php?course_id=229` |
| 5 | 12th English live | 13 | `https://others.streamfiles.eu.org/motion/subjects.php?course_id=207` |

### 5.1 Aarambh Batch (course_id=213) — subjects

Subjects page shows 4 subjects with content (portal header count differs):

| Subject | subject_id | Topics (topics page) | Videos (subjects page) | Topics URL |
|---|---|---|---|---|
| Physics | 1 | 17 | 45 | `https://others.streamfiles.eu.org/motion/topics.php?subject_id=1&course_id=213` |
| Chemistry | 2 | 11 | 32 | `https://others.streamfiles.eu.org/motion/topics.php?subject_id=2&course_id=213` |
| Maths | 3 | 10 | 22 | `https://others.streamfiles.eu.org/motion/topics.php?subject_id=3&course_id=213` |
| Information | 50 | 12 | 42 | `https://others.streamfiles.eu.org/motion/topics.php?subject_id=50&course_id=213` |

### 5.2 Aarambh — every topic + content URL

Content URL pattern: `https://others.streamfiles.eu.org/motion/content.php?subject_id=<sid>&course_id=213&topic_id=<tid>` (each topic page offers Videos / Notes / DPP).

**Physics (subject_id=1)** — 17 topics:

| topic_id | Topic | topic_id | Topic |
|---|---|---|---|
| 1 | Units & Dimensions and Basic Maths | 11 | Sound Waves |
| 2 | Vector & Calculus | 12 | Heat-1 |
| 3 | Kinematics | 13 | Heat-2 |
| 4 | Constraint Motion NLM Friction | 14 | Thermal Expansion + Elasticity |
| 5 | Circular Motion | 15 | Fluid |
| 6 | Work, Power & Energy | 16 | Surface Tension & Viscosity |
| 7 | Center of Mass | 18 | Geo Optics |
| 8 | Rotational Motion | | |
| 9 | Simple Harmonic Motion | | |
| 10 | Waves | | |

**Chemistry (subject_id=2)** — 11 topics:

| topic_id | Topic | topic_id | Topic |
|---|---|---|---|
| 35 | Periodic Table | 61 | Nomenclature of Organic Compound (IUPAC) |
| 40 | Atomic Structure | 64 | Chemical Bonding |
| 41 | Gaseous State | 158 | Stoichiometry (I) /Mole |
| 42 | Chemical Equilibrium | 165 | GOC |
| 45 | Stoichiometry (II)/Redox Reactions | 228 | Chemical Kinetics |
| 47 | Isomerism | | |

## 6. Allen — `https://others.streamfiles.eu.org/allen/`

Single program rendered: **NEET Batch** — “Comprehensive preparation for medical entrance examinations”, flow: Subjects → Subject Topics → Topic Content.

## 7. VidyaKool — `https://vidyakool.streamfiles.eu.org/` (108 cards captured; infinite-scroll continues beyond)

| # | Batch | Subjects | Lectures | Medium |
|---|---|---|---|---|
| 1 | कक्षा 10वीं विजय Reloaded बैच 2026 | 10 | 153 | Hindi |
| 2 | कक्षा 10वीं Master Batch 2026 | 10 | 242 | Hindi |
| 3 | कक्षा 10वीं विजय बैच 2026 | 12 | 919 | Hindi |
| 4 | कक्षा 10वीं लक्ष्य बैच 2026 | 10 | 60 | Hindi |
| 5 | Vijay Batch 2027 | 26 | 404 | Hindi |
| 6 | Vijay Batch 2027 | 10 | 8 | Hindi |
| 7 | Spoken English Special - Recorded Course | 4 | 53 | Hindi |
| 8 | कक्षा 12वीं हिंदी साहित्य : हुंकार Batch 2023-24 | 1 | 35 | Hindi |
| 9 | कक्षा 12वीं आर्गेनिक केमिस्ट्री : हुंकार Batch 2023-24 | 1 | 66 | Hindi |
| 10 | कक्षा 12वीं भौतिक विज्ञान - विद्याकुल लैब्स | 1 | 19 | Hindi |
| 11 | कक्षा 12वीं रसायन विज्ञान - विद्याकुल लैब्स | 1 | 18 | Hindi |
| 12 | कक्षा 12वीं जीव विज्ञान - विद्याकुल लैब्स | 1 | 18 | Hindi |
| 13 | Hunkaar Reloaded Batch 2026 | 12 | 649 | Hinglish |
| 14 | कक्षा 12वीं Super 100 Batch 2026 | 12 | 85 | Hindi |
| 15 | कक्षा 12वीं Agni Batch 2026 | 12 | 278 | Hindi |
| 16 | कक्षा 12वीं Sankalp Batch 2025 - 26 | 12 | 910 | Hindi |
| 17 | Hunkaar Batch 2026 | 18 | 1178 | Hindi |
| 18 | कक्षा 12वीं Master Batch 2026 | 12 | 298 | Hindi |
| 19 | संघर्ष Batch 2026 | 16 | 359 | Hindi |
| 20 | Hunkaar Batch 2027 | 18 | 943 | Hindi |
| 21 | Hunkaar Batch 2027 | 12 | 10 | Hindi |
| 22 | Hunkaar Reloaded Batch 2026 | 12 | 217 | Hinglish |
| 23 | Cuet Science & Arts General Knowledge & Current Affairs : Sambhav Science Batch 2026 | 1 | 14 | Hinglish |
| 24 | Cuet Arts Geography : Sambhav Arts Batch 2026 | 1 | 15 | Hindi |
| 25 | Cuet Science & Arts General Knowledge & Current Affairs : Sambhav Science Batch 2026 | 1 | 32 | Hinglish |
| 26 | Cuet General Science : Sambhav Science Batch 2026 | 1 | 5 | Hinglish |
| 27 | Cuet Science Math : Sambhav Science Batch 2026 | 1 | 42 | Hinglish |
| 28 | Cuet Arts Geography : Sambhav Arts Batch 2026 | 1 | 40 | Hindi |
| 29 | Cuet Science & Arts English : Sambhav Science Batch 2026 | 1 | 53 | Hindi |
| 30 | Cuet Arts History : Sambhav Arts Batch 2026 | 1 | 44 | Hindi |
| 31 | Cuet Science & Arts Reasoning And Ability : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 32 | Cuet Arts Economics : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 33 | Hunkaar Arts Reloaded Batch 2026 | 14 | 729 | Hindi |
| 34 | कक्षा 10वीं प्रहार बैच 2022-23 | 8 | 81 | Hindi |
| 35 | कक्षा 12वीं हिंदी 2025-26 | 1 | 109 | Hindi |
| 36 | कक्षा 12वीं हिंदी : हुंकार Batch 2026 | 1 | 192 | Hindi |
| 37 | कक्षा 12वीं हिंदी : संघर्ष Batch 2026 | 1 | 8 | Hindi |
| 38 | कक्षा 12वीं हिंदी : हुंकार Batch 2027 | 1 | 1 | Hindi |
| 39 | कक्षा 11वीं हिंदी : हुंकार Batch 2026 | 1 | 156 | Hindi |
| 40 | कक्षा 11वीं हिंदी : Neev Batch 2026 | 1 | 4 | Hindi |
| 41 | कक्षा 12वीं हिंदी : अग्नि Batch 2026 | 1 | 30 | Hindi |
| 42 | कक्षा 12वीं हिंदी : Master Batch 2026 | 1 | 58 | Hindi |
| 43 | कक्षा 11वीं हिंदी : हुंकार Reloaded Batch 2026 | 1 | 35 | Hindi |
| 44 | कक्षा 12वीं हिंदी : हुंकार Reloaded Batch 2026 | 1 | 37 | Hindi |
| 45 | कक्षा 12वीं हिंदी : Super 100 Batch 2026 | 1 | 8 | Hindi |
| 46 | Mix Demo Testing | 6 | 20 | Hindi |
| 47 | Diwali Testing Class | 0 | Total Classes: 0 | Hindi |
| 48 | Class 11th Youtube Course | 1 | 8 | Hinglish |
| 49 | Class 8 Science Full Course | 1 | 14 | Hindi |
| 50 | Class 9th Hunkaar English Medium | 4 | 288 | Hinglish |
| 51 | Class 10th Hunkaar English Medium | 4 | 347 | Hinglish |
| 52 | Class 12th Chemistry Practical Labs | 1 | 6 | Hindi |
| 53 | Class 12th Vijay Batch 2026 | 18 | 961 | Hinglish |
| 54 | Class 12th Vijay Early Access Batch 2025-26 | 12 | 683 | Hindi |
| 55 | Class 10th Vijay Batch 2024-25 | 0 | Total Classes: 0 | Hindi |
| 56 | Class 12th Vijay Batch 2024-25 | 0 | Total Classes: 0 | Hinglish |
| 57 | Class 10th Vijay Batch 2025 Relaunched | 10 | 96 | Hindi |
| 58 | Class 12th Vijay Batch 2025 Relaunched | 12 | 132 | Hinglish |
| 59 | Class 12th Vijay Batch 2023-2024 ( English Medium ) | 12 | 522 | Hinglish |
| 60 | Class 12th Math : Vijay Batch 2027 | 1 | 42 | Hinglish |
| 61 | Class 12th Biology : Vijay Batch 2027 | 1 | 55 | Hinglish |
| 62 | Class 12th Physics : Vijay Batch 2027 | 1 | 51 | Hinglish |
| 63 | Cuet Arts Geography : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 64 | Cuet Arts Political Science : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 65 | Cuet Arts History : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 66 | Cuet Science & Arts General Knowledge & Current Affairs : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 67 | Cuet Science & Arts English : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 68 | Cuet Science & Arts Hindi : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 69 | Cuet Science Biology : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 70 | Cuet Science Mathematics : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 71 | Cuet Science Chemistry : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 72 | Cuet Science Physics : Nirnay Practice Series Batch 2025 | 1 | 5 | Hinglish |
| 73 | Cuet Science Physics : Sambhav Science Batch 2025 | 0 | Total Classes: 0 | Hinglish |
| 74 | Physics : Selection Batch 2025 | 1 | 16 | Hindi |
| 75 | Physics : Selection Batch | 1 | 21 | Hindi |
| 76 | Physics : Neet Target 2025 | 0 | Total Classes: 0 | Hindi |
| 77 | Physics : Target 2025 | 0 | Total Classes: 0 | Hindi |
| 78 | Physics : Neet Fighter Batch 2024 | 1 | 31 | Hindi |
| 79 | Physics : Fighter Batch 2024 | 1 | 69 | Hindi |
| 80 | Class 12th Physics Board Warriors 2022 - 2023 | 1 | 25 | Hinglish |
| 81 | Class 12th Physics Masterclasses 2021-22 | 1 | 135 | Hinglish |
| 82 | Class 11th Physics : Neev Batch 2026 | 1 | 16 | Hinglish |
| 83 | Class 12th Physics : Super 100 Batch 2026 | 1 | 7 | Hinglish |
| 84 | Class 12th Physics : Lakshya Batch 2026 | 1 | 13 | Hinglish |
| 85 | Class 12th Physics : Sangharsh Batch 2026 | 1 | 21 | Hinglish |
| 86 | Defence Nda Physics : Nda-1 Officer Batch 2026 | 1 | 7 | Hinglish |
| 87 | Chemistry : Operation S-14 Batch 2025 | 0 | Total Classes: 0 | Hinglish |
| 88 | Defence Nda Chemistry : Nda-2 Officer Batch 2025 | 1 | 2 | Hinglish |
| 89 | Chemistry : Selection Batch 2025 | 1 | 25 | Hindi |
| 90 | Chemistry : Selection Batch | 1 | 22 | Hindi |
| 91 | Chemistry : Neet Target 2025 | 0 | Total Classes: 0 | Hindi |
| 92 | Chemistry : Target 2025 | 0 | Total Classes: 0 | Hindi |
| 93 | Chemistry : Neet Fighter Batch 2024 | 1 | 104 | Hindi |
| 94 | Chemistry : Fighter Batch 2024 | 1 | 62 | Hindi |
| 95 | Class 12th Chemistry : Board Warriors 2022 - 2023 | 1 | 48 | Hinglish |
| 96 | Class 12th Chemistry Masterclasses 2021-22 | 1 | 113 | Hinglish |
| 97 | Class 11th Chemistry - Hindi Medium | 1 | 1 | Hindi |
| 98 | Class 12th Chemistry - Hindi Medium | 1 | 22 | Hindi |
| 99 | Class 11th Chemistry : Neev Batch 2026 | 1 | 5 | Hinglish |
| 100 | Class 12th Chemistry : Super 100 Batch 2026 | 1 | 6 | Hinglish |
| 101 | Class 12th Chemistry : Lakshya Batch 2026 | 1 | 2 | Hinglish |
| 102 | Class 12th Chemistry : Sangharsh Batch 2026 | 1 | 14 | Hinglish |
| 103 | Defence Nda Chemistry : Nda-1 Officer Batch 2026 | 1 | 7 | Hinglish |
| 104 | Class 12th Chemistry : Vijay Batch 2027 | 0 | Total Classes: 0 | Hinglish |
| 105 | Class 12th Chemistry : Hunkaar Batch 2027 | 1 | 81 | Hinglish |
| 106 | Class 12th Chemistry : Master Batch 2026 | 1 | 38 | Hinglish |
| 107 | Biology : Selection Batch 2025 | 1 | 24 | Hindi |
| 108 | Biology : Neet Target 2025 | 0 | Total Classes: 0 | Hindi |

_Note: the portal lazy-loads more cards (“Loading more batches…”) beyond #108. Per-batch deep URLs are not rendered in card text; entry point is the portal URL above. Thumbnail images are hosted on VidyaKul CDNs (cloudfront/S3) as rendered in the source page._

## 8. Indexed samples from portals that returned HTTP 500 at capture

- **Vidyakul** (`others.streamfiles.eu.org/vidyakul/`): search-indexed course cards include e.g. a Class 11 course — 1,063 lectures, 7 teachers, 7 subjects, 138 chapters (Saddam Sir, Gyanendra Sir, Ashmit Sir +4); a Class 12 course — 1,510 lectures, 8 teachers, 7 subjects, 142 chapters; and many Class 12/Unknown cards ranging 17–1,209 lectures.
- **Next Toppers** (`others.streamfiles.eu.org/nt/subjects.php?class=9`): “No Live Schedule Found” for today; Class 9 subjects shown include Math (Shobhit Nirwan), Social Science (Digraj Singh Rajput), Hindi (Lali Verma), Information Technology (Barkha Gupta).

## 9. Totals captured

| Portal | Batches/courses captured |
|---|---|
| Main Pw (known deep links) | 5 |
| CDS Journey | 16 |
| IIT School | 12 |
| Motion | 5 courses (Aarambh drilled to 4 subjects / 28 topics / 28 content URLs) |
| Allen | 1 program |
| VidyaKool | 108 cards (more lazy-load) |
| **Total named batches** | **147** (+ portal directory of 12 portals) |
