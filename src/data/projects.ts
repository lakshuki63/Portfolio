export type ProjectCategory = "ai-ml" | "web" | "research";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  highlights?: string[];
  how?: string;
  pipeline?: { name: string; detail: string }[];
  tech: string[];
  category: ProjectCategory[];
  label: string;
  /** Leave out while the repo is private, otherwise visitors get a 404. */
  github?: string;
  extraLinks?: { label: string; href: string }[];
  live?: string;
  image?: string;
  featured: boolean;
  status?: "in-progress" | "team";
  year?: string;
};

export const categoryLabels: Record<ProjectCategory, string> = {
  "ai-ml": "AI / ML",
  web: "Web",
  research: "Research",
};

export const projects: Project[] = [
  // ---------------- Featured ----------------
  {
    slug: "kohra-alert",
    title: "Kohra Alert",
    subtitle: "Fog Alerts for North Indian Highways",
    tagline: "Know when to leave. Know how fast to go.",
    description:
      "Every winter, dense fog (kohra) covers North India's highways and visibility drops below 50 m in minutes. Kohra Alert forecasts the fog risk on your real road for every departure hour, stars the safest time to leave, and warns you by voice before you drive into fog.",
    highlights: [
      "Fog forecast per departure hour on your route, with a safe speed per stretch",
      "Ride Mode: spoken Hindi or English warnings 10, 5 and 2 km before fog",
      "Kohra Co-pilot on Amazon Bedrock: \"Till where is the fog?\"",
      "Safest-road comparison, Safe Arrival trip link, hourly email alerts",
      "93% of dense-fog hours warned on an unseen winter, 8.6× better than chance",
    ],
    how: "Airports report visibility every 30 minutes; highways don't. Four XGBoost models (one per IMD fog level) trained on 16 winters at 19 North Indian airports, using weather-only inputs, so they can score any point on a highway. Every forecast is checked against airport reports and published as a public track record.",
    tech: ["Python", "XGBoost", "AWS Lambda", "Amazon Bedrock", "Amazon Polly", "Amazon Location", "DynamoDB", "AWS Amplify", "Leaflet"],
    category: ["ai-ml", "web"],
    label: "AI/ML · Web",
    github: "https://github.com/lakshuki63/kohra-alert",
    live: "https://kohra-alert.amplify.app/",
    featured: true,
    year: "2026",
  },
  {
    slug: "icarus-x",
    title: "ICARUS-X",
    subtitle: "Space Weather Forecasting & GIC Risk Assessment",
    tagline: "Predicting geomagnetic storms before they hit the grid.",
    description:
      "Real-time prediction of geomagnetic storms and geomagnetically induced current (GIC) risk, fusing NASA SDO magnetograms with NOAA DSCOVR solar-wind data.",
    how: "A 5-module pipeline from raw solar imagery to a risk dashboard.",
    pipeline: [
      { name: "M1 Visionary", detail: "YOLOv10 + CNN detects active regions in magnetograms" },
      { name: "M2 Predictor", detail: "BiGRU + attention forecasts the Kp index 3–24 h ahead" },
      { name: "M3 Sentinel", detail: "XGBoost + focal loss classifies storm severity (G0–G4)" },
      { name: "M4 GIC Risk", detail: "Empirical model + MC Dropout uncertainty" },
      { name: "M5 Architect", detail: "FastAPI + React dashboard" },
    ],
    tech: ["Python", "PyTorch", "YOLOv10", "BiGRU", "XGBoost", "FastAPI", "React", "PostgreSQL"],
    category: ["ai-ml", "research"],
    label: "AI/ML · Research",
    github: "https://github.com/lakshuki63/Icarus-X",
    extraLinks: [{ label: "Front end repo", href: "https://github.com/lakshuki63/vercel_icarus" }],
    featured: true,
  },
  {
    slug: "aividya",
    title: "AiVidya",
    subtitle: "AI News, Trends & Learning Platform",
    tagline: "A daily AI briefing, written by an LLM, with citations.",
    description:
      "Aggregates AI news from 11 sources (research labs, arXiv, tech press, Hacker News), de-duplicates and clusters stories, tracks trends, and writes an LLM-generated daily briefing with citations.",
    highlights: [
      "Daily AI Briefing (with Student mode)",
      "AI Trend Radar: 30 days, 18 topics",
      "Story clustering + searchable news feed",
      "Blogs/vlogs, Markdown editor, learning hub, reading list",
    ],
    how: "Serverless: a scheduled GitHub Actions pipeline (fetch → clean → cluster → LLM briefing via GitHub Models with guardrails) outputs JSON that a static front end renders on Vercel.",
    tech: ["Python", "GitHub Actions", "LLMs", "JavaScript", "HTML/CSS", "Vercel"],
    category: ["ai-ml", "web"],
    label: "AI/ML · Web",
    github: "https://github.com/lakshuki63/AiVidya",
    live: "https://aividya-xi.vercel.app",
    featured: true,
  },
  {
    slug: "pravah",
    title: "Pravah",
    subtitle: "LLMOps-Driven AI Travel Planner",
    tagline: "Real routes, AI-picked stops, observability-first.",
    description:
      "Pick a source and destination, see the real driving route, distance and ETA, plus AI-recommended stops (food, nature, heritage, rest) placed on the route.",
    how: "Gemini 2.5 Flash with JSON-only structured output, retries and fallbacks. Built observability-first with Datadog: API, LLM latency and quality metrics, plus detection rules for error spikes and silent failures.",
    tech: ["FastAPI", "React", "Gemini API", "Google Maps", "Docker", "Datadog"],
    category: ["ai-ml", "web"],
    label: "AI/ML · Web",
    github: "https://github.com/lakshuki63/Pravah",
    // private repo, add back once public: "Pravah 2.0" https://github.com/lakshuki63/Pravah-2.0
    featured: true,
    status: "in-progress",
  },
  {
    slug: "ra-woa",
    title: "RA-WOA",
    subtitle: "Reinforcement-Adaptive Whale Optimization",
    tagline: "A metaheuristic that learns which way to swim.",
    description:
      "A self-adaptive Whale Optimization Algorithm. A UCB1 multi-armed bandit picks the search strategy instead of a coin flip, parameters adapt to population diversity, and Lévy-flight jumps help it escape local minima.",
    how: "Benchmarked against standard WOA, and applied to NP-hard cluster-head selection in a simulated 100-node Wireless Sensor Network.",
    tech: ["Python", "NumPy", "UCB1", "Metaheuristics"],
    category: ["research"],
    label: "Research",
    github: "https://github.com/lakshuki63/RA-WOA",
    featured: true,
  },
  {
    slug: "visionenforce",
    title: "VisionEnforce",
    subtitle: "AI Traffic Violation Detection (Gridlock)",
    tagline: "Draw a zone on live CCTV, catch violations inside it.",
    description:
      "Real-time traffic-violation detection on live CCTV feeds. Users draw custom polygon zones and violations are detected inside them.",
    highlights: [
      "Congestion radar map with per-camera risk scores",
      "Officer challan review queue",
      "Analytics heatmaps + licence-plate OCR",
      "CPU-only inference",
    ],
    tech: ["YOLOv8n (ONNX)", "FastAPI", "WebSocket", "Shapely", "SQLAlchemy", "OCR", "Canvas"],
    category: ["ai-ml"],
    label: "AI/ML · Computer Vision",
    github: "https://github.com/lakshuki63/Gridlock",
    featured: true,
  },
  {
    slug: "tartal",
    title: "TarTal",
    subtitle: "Songs to Guitar Tabs That Fit Your Hand",
    tagline: "Any song, including Indian film and classical, as playable tabs.",
    description:
      "Turns any song into guitar tabs fitted to your hand span, your guitar's scale length, and a level from 1 to 5.",
    how: "A \"Listen\" stage (Demucs stem separation, beat/tempo, vocal melody, chords, bass, key/raga/tala) produces a lead sheet; the \"Arrange\" stage uses a hand model, capo search, k-best Viterbi and a tab language-model re-rank. Shown in an alphaTab viewer with an agent chat panel.",
    tech: ["Python", "PyTorch", "Demucs", "FastAPI", "Redis", "Docker", "Next.js", "alphaTab"],
    category: ["ai-ml"],
    label: "AI/ML · Audio",
    github: "https://github.com/lakshuki63/TarTal",
    featured: true,
    status: "in-progress",
  },
  {
    slug: "ertmac-nwis",
    title: "eRTMAC-NWIS",
    subtitle: "Nearby Wells Intelligence System",
    tagline: "What past wells can tell the one being drilled now.",
    description:
      "A Smart India Hackathon 2026 team project for an Oil India Limited problem statement. It connects old drilling reports, similar nearby wells and live sensor data, so engineers can spot trouble such as a stuck pipe earlier.",
    how: "In a replay of one real well from the public Volve dataset, it raised a warning about 106 m (roughly 44 minutes) before the recorded stuck-pipe incident. It's a prototype, tested on a mix of public and synthetic well data.",
    pipeline: [
      { name: "M1 Data & NLP", detail: "OCR + NLP turn daily drilling reports into structured events" },
      { name: "M2 Similar wells", detail: "AHP ranks nearby wells by engineering similarity, not just distance" },
      { name: "M3 Live monitor", detail: "CUSUM drift detection + Smith-Waterman matching on streamed telemetry" },
      { name: "M4 Knowledge graph", detail: "GraphRAG briefings linked back to source reports" },
      { name: "M5 Decision agent", detail: "Answers engineering questions with citations" },
    ],
    tech: ["Python", "FastAPI", "Flask", "WebSockets", "ChromaDB", "NetworkX", "Qwen 2.5", "Gemini", "Leaflet"],
    category: ["ai-ml", "research"],
    label: "AI/ML · Team",
    github: "https://github.com/lakshuki63/SIH_2026_PLANNS_02",
    featured: true,
    status: "team",
  },

  // ---------------- More ----------------
  {
    slug: "icarus",
    title: "Icarus",
    subtitle: "3D Space-Weather Dashboard",
    tagline: "Solar flares on a rotating globe.",
    description:
      "Solar flares on a rotating globe, CME visualiser, aurora forecast, heatmaps, timeline and news feed.",
    tech: ["React 19", "Vite", "three.js", "GSAP", "NASA DONKI", "NOAA SWPC"],
    category: ["web"],
    label: "Web",
    github: "https://github.com/lakshuki63/icarus",
    featured: false,
    status: "team",
  },
  {
    slug: "sih-lca",
    title: "AI-Driven LCA Platform",
    subtitle: "Smart India Hackathon",
    tagline: "Footprint prediction for metallurgy and mining.",
    description:
      "Predicts CO₂, water and energy footprints for metallurgy and mining with multi-output regression, to advance circularity and sustainability.",
    tech: ["React", "Vite", "MUI", "FastAPI", "scikit-learn"],
    category: ["ai-ml", "web"],
    label: "AI/ML · Web",
    github: "https://github.com/lakshuki63/SIH",
    featured: false,
  },
  {
    slug: "civicsync",
    title: "CivicSync",
    subtitle: "GovTech Property Transfer",
    tagline: "One flow across five departments.",
    description:
      "Unifies post-purchase property ownership transfer across 5 departments: DigiLocker, Aadhaar eKYC, tracking, payments, officer queues and audit logs.",
    tech: ["Next.js 14", "Tailwind", "Zustand", "Express", "Prisma", "PostgreSQL", "Docker"],
    category: ["web"],
    label: "Web",
    github: "https://github.com/lakshuki63/civicsync",
    featured: false,
  },
  {
    slug: "vidyut",
    title: "Vidyut",
    subtitle: "Smart Campus Energy Predictor",
    tagline: "Forecasts, spikes and savings per building.",
    description:
      "Building-level consumption forecasts, anomaly (spike) detection, and saving suggestions.",
    tech: ["Python", "RandomForest", "XGBoost", "Flask"],
    category: ["ai-ml"],
    label: "AI/ML",
    github: "https://github.com/lakshuki63/Vidyut",
    live: "https://vidyut-4fom.vercel.app",
    featured: false,
  },
  {
    slug: "eodc-marl",
    title: "EODC-MARL",
    subtitle: "Data-Centre Energy Optimisation",
    tagline: "Multi-agent RL for cooler data centres.",
    // TODO(PROFILE §4): one more line
    description: "Energy optimisation in data centres using multi-agent reinforcement learning.",
    tech: ["Python", "MARL"],
    category: ["ai-ml", "research"],
    label: "AI/ML · Research",
    // private repo, add back once public: https://github.com/lakshuki63/EODC_MARL
    featured: false,
  },
  {
    slug: "yt-rag",
    title: "YouTube Transcript RAG",
    subtitle: "Chrome Extension",
    tagline: "Chat with any YouTube video.",
    description: "Chrome extension to chat with any YouTube video's transcript using LangChain RAG.",
    tech: ["LangChain", "Hugging Face (Qwen)", "FastAPI", "Chrome Extension"],
    category: ["ai-ml"],
    label: "AI/ML",
    github: "https://github.com/lakshuki63/Youtube_transcript_RAG",
    featured: false,
  },
  {
    slug: "yt-mcp",
    title: "YT MCP Client",
    subtitle: "Model Context Protocol",
    tagline: "YouTube, through MCP.",
    // TODO(PROFILE §4): one more line
    description: "MCP (Model Context Protocol) client for YouTube.",
    tech: ["Python", "MCP"],
    category: ["ai-ml"],
    label: "AI/ML",
    // private repo, add back once public: https://github.com/lakshuki63/YT_mcp_client
    featured: false,
  },
  {
    slug: "jigyasa",
    title: "Jigyasa",
    subtitle: "Semantic Research Workspace",
    tagline: "Search research by meaning.",
    // TODO(PROFILE §4): one more line + tech
    description: "Semantic research workspace.",
    tech: [],
    category: ["ai-ml", "research"],
    label: "AI/ML · Research",
    // private repo, add back once public: https://github.com/lakshuki63/Jigyasa
    featured: false,
  },
  {
    slug: "parkify",
    title: "Parkify",
    subtitle: "Smart Car-Parking System",
    tagline: "Find and reserve a spot.",
    description: "Find and reserve parking spots, with admin management.",
    tech: ["PHP", "JavaScript", "MySQL"],
    category: ["web"],
    label: "Web",
    github: "https://github.com/lakshuki63/parkify",
    live: "https://parkify.great-site.net",
    featured: false,
  },
  {
    slug: "currency-converter",
    title: "Currency Converter",
    subtitle: "Real-time rates",
    tagline: "Live exchange rates.",
    description: "Real-time currency converter.",
    tech: ["JavaScript", "HTML", "CSS"],
    category: ["web"],
    label: "Web",
    github: "https://github.com/lakshuki63/CURRENCY_CONVERTOR",
    live: "https://currency-convertor-pink.vercel.app",
    featured: false,
  },
  {
    slug: "anamika-art",
    title: "anamika_art",
    subtitle: "Art website",
    tagline: "A home for my artwork.",
    // TODO(PROFILE §4): live link if deployed
    description: "Website for my artwork.",
    tech: ["TypeScript"],
    category: ["web"],
    label: "Web",
    // private repo, add back once public: https://github.com/lakshuki63/anamika_art
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const moreProjects = projects.filter((p) => !p.featured);
