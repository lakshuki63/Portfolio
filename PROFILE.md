# PROFILE.md: Everything about Lakshuki Hatwar

> The single source of truth for all personal info, links, projects and skills used in the portfolio.
> Use this file to fill `src/data/*.ts`. Don't invent facts; if something is marked **TODO**, leave a placeholder and ask.

---

## 1. Identity

| Field | Value |
|---|---|
| Full name | **Lakshuki Hatwar** |
| Artist name | **Anamika** (`@anamikaaa_art`) |
| Tagline | AI & ML Engineer · Artist · Builder |
| Education | B.Tech, Computer Science & Engineering (AI & ML), **IIIT Nagpur** (Indian Institute of Information Technology, Nagpur) |
| Location | Nagpur, Maharashtra, India |
| Status | Student, open to internships and collaborations |

### Short bio (hero / meta description)
B.Tech CSE (AI & ML) student at IIIT Nagpur who builds AI-powered applications, from computer vision and LLM systems to full-stack products, and paints when not coding.

### Long bio (About section)
I'm pursuing my B.Tech in Computer Science and Engineering (AI & ML) at IIIT Nagpur. I enjoy building projects that combine artificial intelligence with practical software engineering: machine learning, deep learning, large language models, and full-stack AI applications.

Outside coding, I spend a lot of time drawing and painting. Art has taught me patience, observation and attention to detail, and those qualities shape how I approach software development too.

### Rotating subtitle lines
- B.Tech CSE (AI & ML) Student at IIIT Nagpur
- Aspiring AI & Machine Learning Engineer
- Building AI-Powered Applications
- Computer Vision | LLMs | Full-Stack Development
- Artist | Developer | Lifelong Learner

---

## 2. Links & contact

| Platform | Link |
|---|---|
| Email | lakshukihatwar@gmail.com |
| GitHub | https://github.com/lakshuki63 |
| LinkedIn | https://www.linkedin.com/in/lakshuki-hatwar-a80090324 |
| Instagram (art) | https://www.instagram.com/anamikaaa_art |
| Portfolio repo | https://github.com/lakshuki63/Portfolio |
| Resume | `public/resume.pdf`, **TODO: add file** |

---

## 3. Featured projects (show these big)

### 1. ICARUS-X: Space Weather Forecasting & GIC Risk Assessment
- **Repo:** https://github.com/lakshuki63/Icarus-X
- **Live:** https://vercelicarus.vercel.app (front end, repo: https://github.com/lakshuki63/vercel_icarus)
- **What:** Real-time prediction of geomagnetic storms and geomagnetically induced current (GIC) risk, fusing NASA SDO magnetograms with NOAA DSCOVR solar-wind data.
- **How:** a 5-module pipeline:
  - M1 Visionary: YOLOv10 + CNN detects active regions in magnetograms
  - M2 Predictor: BiGRU + attention forecasts the Kp index 3–24 h ahead
  - M3 Sentinel: XGBoost + focal loss classifies storm severity (G0–G4)
  - M4 GIC Risk: empirical model + MC Dropout uncertainty
  - M5 Architect: FastAPI + React dashboard
- **Tech:** Python, PyTorch, YOLOv10, BiGRU, XGBoost, FastAPI, React, PostgreSQL
- **Category:** AI/ML · Research

### 2. AiVidya: AI News, Trends & Learning Platform
- **Repo:** https://github.com/lakshuki63/AiVidya
- **Live:** https://aividya-xi.vercel.app
- **What:** Aggregates AI news from 11 sources (research labs, arXiv, tech press, Hacker News), de-duplicates and clusters stories, tracks trends, and writes an LLM-generated daily briefing with citations.
- **Features:** Daily AI Briefing (with Student mode), AI Trend Radar (30-day, 18 topics), story clustering, searchable news feed, blogs/vlogs, Markdown editor, learning hub, reading list.
- **How:** serverless. A scheduled GitHub Actions pipeline (fetch → clean → cluster → LLM briefing via GitHub Models with guardrails) outputs JSON that a static front end renders on Vercel.
- **Tech:** Python, GitHub Actions, LLMs (GitHub Models), JavaScript, HTML/CSS, Vercel
- **Category:** AI/ML · Web

### 3. Pravah: LLMOps-Driven AI Travel Planner
- **Repo:** https://github.com/lakshuki63/Pravah (v2: https://github.com/lakshuki63/Pravah-2.0)
- **What:** AI travel planner: pick source and destination, see the real driving route, distance and ETA, plus AI-recommended stops (food, nature, heritage, rest) placed on the route.
- **How:** Gemini 2.5 Flash with JSON-only structured output, retries and fallbacks. Built observability-first with Datadog: API, LLM latency and quality metrics, plus detection rules for error spikes and silent failures.
- **Tech:** FastAPI, React, Gemini API, Google Maps / Places API, Docker, Datadog
- **Category:** AI/ML · Web

### 4. RA-WOA: Reinforcement-Adaptive Whale Optimization Algorithm
- **Repo:** https://github.com/lakshuki63/RA-WOA
- **What:** A self-adaptive version of the Whale Optimization Algorithm. A UCB1 multi-armed bandit picks the search strategy (instead of a coin flip), parameters adapt to population diversity, and Lévy-flight jumps help it escape local minima.
- **Application:** benchmarked against standard WOA, and applied to NP-hard cluster-head selection in a simulated 100-node Wireless Sensor Network.
- **Tech:** Python, NumPy, Reinforcement Learning (UCB1), Metaheuristics
- **Category:** Research

### 5. VisionEnforce (Gridlock): AI Traffic Violation Detection
- **Repo:** https://github.com/lakshuki63/Gridlock
- **What:** Real-time traffic-violation detection on live CCTV feeds. Users draw custom polygon zones and violations are detected inside them.
- **Features:** congestion radar map with per-camera risk scores, interactive zone detection, officer challan review queue, analytics heatmaps, licence-plate OCR, CPU-only inference.
- **Tech:** YOLOv8n (ONNX), FastAPI (REST + WebSocket), Shapely, SQLAlchemy, OCR, HTML/JS Canvas
- **Category:** AI/ML · Computer Vision

### 6. TarTal: Songs to Guitar Tabs That Fit Your Hand
- **Repo:** https://github.com/lakshuki63/TarTal
- **What:** Turns any song, including Indian film and classical music, into guitar tabs fitted to your hand span, your guitar's scale length, and a level from 1 to 5. *(In progress.)*
- **How:** "Listen" stage (Demucs stem separation, beat/tempo, vocal melody, chords, bass, key/raga/tala) produces a lead sheet. The "Arrange" stage then uses a hand model, capo search, k-best Viterbi and a tab language-model re-rank. Shown with an alphaTab viewer and an agent chat panel.
- **Tech:** Python, PyTorch, Demucs, FastAPI, Huey + Redis, Docker, Next.js, alphaTab, LLM agent
- **Category:** AI/ML · Audio

---

## 4. More projects (compact grid)

| Project | Description | Tech | Links |
|---|---|---|---|
| **Icarus** | 3D space-weather dashboard: solar flares on a rotating globe, CME visualiser, aurora forecast, heatmaps, timeline, news feed. *(Team project.)* | React 19, Vite, three.js, react-globe.gl, GSAP, NASA DONKI, NOAA SWPC | https://github.com/lakshuki63/icarus |
| **AI-Driven LCA Platform (SIH)** | Smart India Hackathon: predicts CO₂, water and energy footprints for metallurgy and mining with multi-output regression, to advance circularity and sustainability. | React, Vite, MUI, FastAPI, scikit-learn | https://github.com/lakshuki63/SIH |
| **CivicSync** | GovTech platform that unifies post-purchase property ownership transfer across 5 departments: DigiLocker, Aadhaar eKYC, tracking, payments, officer queues, audit logs. | Next.js 14, Tailwind, Zustand, Node/Express, Prisma, PostgreSQL, JWT, Docker | https://github.com/lakshuki63/civicsync |
| **Vidyut** | Smart campus energy predictor: building-level consumption forecasts, anomaly (spike) detection, and saving suggestions. | Python, RandomForest/XGBoost, Flask, dashboard | https://github.com/lakshuki63/Vidyut · https://vidyut-4fom.vercel.app |
| **EODC-MARL** | Energy optimisation in data centres using multi-agent reinforcement learning. **TODO: one more line** | Python, MARL | https://github.com/lakshuki63/EODC_MARL |
| **YouTube Transcript RAG** | Chrome extension to chat with any YouTube video's transcript using LangChain RAG. | LangChain, Hugging Face (Qwen), FastAPI, Chrome Extension | https://github.com/lakshuki63/Youtube_transcript_RAG |
| **YT MCP Client** | MCP (Model Context Protocol) client for YouTube. **TODO: one more line** | Python, MCP | https://github.com/lakshuki63/YT_mcp_client |
| **Jigyasa** | Semantic research workspace. **TODO: one more line + tech** | | https://github.com/lakshuki63/Jigyasa |
| **Parkify** | Smart car-parking system: find and reserve spots, with admin management. | PHP, JavaScript, MySQL | https://github.com/lakshuki63/parkify · https://parkify.great-site.net |
| **Currency Converter** | Real-time currency converter. | JavaScript, HTML, CSS | https://github.com/lakshuki63/CURRENCY_CONVERTOR · https://currency-convertor-pink.vercel.app |
| **anamika_art** | Website for my artwork. **TODO: live link if deployed** | TypeScript | https://github.com/lakshuki63/anamika_art |

> Not shown on the site: `Practice` (learning repo), `test_demo_server`, `lakshuki63` (profile README), `Portfolio` (this site).

---

## 5. Skills

| Group | Skills |
|---|---|
| Languages | Python, C++, C, Java, JavaScript, TypeScript, HTML, CSS, SQL |
| AI / ML | PyTorch, TensorFlow, scikit-learn, XGBoost, Pandas, NumPy, CNNs, Transformers, YOLO, ONNX |
| LLMs & GenAI | LangChain, Hugging Face, RAG, Gemini API, MCP, LLMOps, prompt/structured output |
| Reinforcement learning & optimisation | Multi-armed bandits, MARL, metaheuristics |
| Full-stack | React, Next.js, FastAPI, Flask, Node.js, Express, Tailwind CSS, Firebase |
| Databases | PostgreSQL, MySQL, MongoDB, SQLite, Prisma, Redis |
| DevOps & tools | Docker, Git, GitHub Actions, Vercel, Datadog, Linux, VS Code, Figma |

### Currently learning
- Large Language Models (LLMs)
- Retrieval-Augmented Generation (RAG)
- MLOps
- AI System Design

---

## 6. Art

- **Instagram:** https://www.instagram.com/anamikaaa_art (`@anamikaaa_art`)
- **Art website repo:** https://github.com/lakshuki63/anamika_art
- **Mediums:** digital illustration and traditional (drawing and painting). **TODO: confirm (watercolour? acrylic? pencil?)**
- **Hero artwork:** original Spider-Man piece (`spider.jpg` from the GitHub profile README repo, https://github.com/lakshuki63/lakshuki63)
- **Artwork files:** put them in `public/art/` (12–20 best pieces, full resolution)
- **Art statement:** "Whether it's digital illustrations or traditional artwork, I enjoy creating things from scratch, the same mindset I bring to software development."

For each artwork, fill in (in `src/data/art.ts`):
| file | title | medium | year |
|---|---|---|---|
| spider.jpg | Spider-Man | **TODO** | **TODO** |
| … | … | … | … |

---

## 7. Achievements & experience

- Smart India Hackathon (SIH): AI-Driven LCA Tool for metallurgy and mining. **TODO: round reached / result**
- **TODO:** internships, hackathon wins, certifications, clubs, positions of responsibility
- **TODO:** CGPA (optional), graduation year

---

## 8. Website meta (SEO)

- **Title:** Lakshuki Hatwar | AI & ML Engineer & Artist
- **Description:** Portfolio of Lakshuki Hatwar, B.Tech CSE (AI & ML) student at IIIT Nagpur. AI/ML projects, full-stack apps and original artwork.
- **Keywords:** Lakshuki Hatwar, AI ML engineer, IIIT Nagpur, machine learning portfolio, LLM, computer vision, artist, Anamika art
- **Domain:** **TODO** (e.g. lakshuki.dev or lakshuki.vercel.app)
