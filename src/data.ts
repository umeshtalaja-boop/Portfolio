export const me = {
  name: "Smit Limbasiya",
  /** LeetCode problems solved, shown as "700+" across the site. */
  leetcodeSolved: 700,
  short: "Smit",
  role: "Software Engineer & AI/ML Developer",
  email: "smitlimbasiya24412@gmail.com",
  location: "Gandhinagar, India",
  github: "https://github.com/SMIT-LIMBASIYA",
  linkedin: "https://linkedin.com/in/smitlimbasiya",
  leetcode: "https://leetcode.com/u/LB_SMIT/",
  gfg: "https://www.geeksforgeeks.org/profile/smitlimbas480q",
};

/** Role-specific resumes, built from resume/*.html with `node resume/build.mjs`. */
export const resumes = [
  {
    id: "software",
    label: "Software engineering",
    note: "Backend, distributed systems and testing",
    file: "/resume/Smit_Limbasiya_Resume_Software_Engineering.pdf",
  },
  {
    id: "genai",
    label: "Generative AI",
    note: "LLM apps, RAG pipelines and evaluation",
    file: "/resume/Smit_Limbasiya_Resume_Generative_AI.pdf",
  },
  {
    id: "ai-ml",
    label: "AI and machine learning",
    note: "Forecasting, reinforcement learning and LLMs",
    file: "/resume/Smit_Limbasiya_Resume_AI_ML.pdf",
  },
];

export type IconName = "mail" | "github" | "linkedin" | "leetcode" | "gfg";

export const socials: { label: string; handle: string; href: string; icon: IconName }[] = [
  { label: "Email", handle: me.email, href: `mailto:${me.email}`, icon: "mail" },
  { label: "GitHub", handle: "SMIT-LIMBASIYA", href: me.github, icon: "github" },
  { label: "LinkedIn", handle: "smitlimbasiya", href: me.linkedin, icon: "linkedin" },
  { label: "LeetCode", handle: "LB_SMIT", href: me.leetcode, icon: "leetcode" },
  { label: "GeeksforGeeks", handle: "smitlimbas480q", href: me.gfg, icon: "gfg" },
];

export type Project = {
  tier?: "main" | "sub";
  id: string;
  title: string;
  sub: string;
  /** Areas the project belongs to; drives the Projects page filters. */
  categories: string[];
  description: string;
  detail: string;
  tech: string[];
  highlights: string[];
  repo: string;
  live?: string;
};

export const projects: Project[] = [
  {
    tier: "main",
    id: "capitalup-ai",
    title: "CapitalUP",
    sub: "Real-time brokerage platform",
    categories: ["Backend", "FinTech", "Generative AI", "Chatbot"],
    description: "A real-time brokerage platform with advanced trading features.",
    detail:
      "The public repository contains the AI component of CapitalUP: PostgreSQL-backed account, order, portfolio and stock tools; an input guard; intent routing; database migrations; and evaluation datasets.",
    tech: ["Node.js", "Express.js", "PostgreSQL", "Redis", "WebSockets", "LangChain"],
    highlights: [
      "In-memory price-time priority matching engine using a Red-Black Tree",
      "Order matching for Market, Limit, IOC and FOK orders with partial fills, cancellation and deterministic per-symbol processing",
      "Database-backed tools for stock quotes, portfolios, orders, balances and profiles",
      "Structured input guard and decision-routing layers for brokerage queries",
    ],
    repo: "https://github.com/UTSKER/CapitalUp",
  },
  {
    tier: "main",
    id: "neuroroute",
    title: "NeuroRoute",
    sub: "Adaptive AI inference for a chatbot",
    categories: ["Chatbot", "Generative AI", "Backend"],
    description:
      "A chatbot that picks the cheapest path that can still answer each question well, checks the answer, and moves to a stronger model only when it has to.",
    detail:
      "NeuroRoute answers questions about an organization's documents and each user's own records. Every request passes through guardrails, conversation memory, a routing engine, a semantic cache, document search or a SQL lookup, a three-tier model ladder and confidence checks. Each step is timed and logged, so you can see why an answer cost what it did.",
    tech: ["Python", "FastAPI", "Redis", "Qdrant", "PostgreSQL", "Docker", "AWS EC2", "Vercel"],
    highlights: [
      "Routes each question to the cheapest path: a cached answer, a SQL template, or a small, medium or large model",
      "Semantic cache, Qdrant search of 20 candidates reranked down to the best 5, and SQL limited to the logged-in user's rows",
      "Confidence scoring, a verifier model for risky topics and input and output guardrails, with at most two escalations before a safe fallback",
      "Independent steps run in parallel, and the chat view streams each step's time, decision and cost",
      "Planned at about 68% cheaper than sending every question to a strong model, at 2.95 million requests a month",
      "Golden-set evaluation of 35 questions (recall@5, MRR, RAG triad, p50 and p95 latency, cost) and about 100 offline tests",
    ],
    repo: "https://github.com/SMIT-LIMBASIYA/NeuroRoute-Adaptive-AI-Inference-Architecture-for-a-Generic-Chatbot",
    live: "https://neuroroute-api.smitlimbasiya.me/",
  },
  {
    tier: "sub",
    id: "dbuddy",
    title: "DBuddy",
    sub: "No-code PostgreSQL workspace",
    categories: ["Backend", "Generative AI"],
    description:
      "A team-built workspace for creating, querying, visualizing and understanding databases with natural-language assistance.",
    detail:
      "Combines a Next.js interface with PostgreSQL, LangChain, LangGraph, authentication, project history, schema diagrams, query execution, optimization, imports, exports and mock-data tooling.",
    tech: ["Next.js", "PostgreSQL", "LangChain", "LangGraph", "Jest", "Stryker"],
    highlights: [
      "Natural-language project creation, query suggestions and error parsing",
      "Schema visualization, database summaries, query history, import and export",
      "Extensive Jest unit suite with mutation-testing configuration",
    ],
    repo: "https://github.com/pranshu05/BackendManager",
  },
  {
    tier: "sub",
    id: "smart-temple",
    title: "Smart Temple Management",
    sub: "Tirupati footfall forecasting",
    categories: ["Machine Learning", "Backend"],
    description:
      "A full-stack forecasting and operations system for pilgrim footfall, staffing and crowd-aware recommendations.",
    detail:
      "A SARIMAX forecasting model with an Express and MongoDB backend plus a React operations dashboard. The notebook reports a 6.4% test MAPE for the buffered forecast.",
    tech: ["Python", "SARIMAX", "Express.js", "MongoDB", "React", "Recharts"],
    highlights: [
      "Sequential SARIMAX forecasting bridge with persisted model artifacts",
      "APIs for forecasts, actual counts, staff allocation and authentication",
      "Interactive dashboard for operations, wait simulation and analytics",
    ],
    repo: "https://github.com/SMIT-LIMBASIYA/Smart-Temple-Management",
  },
  {
    id: "llama2-qlora",
    title: "LLaMA-2 Fine-Tuning",
    sub: "Parameter-efficient tuning via QLoRA",
    categories: ["Generative AI", "Machine Learning"],
    description:
      "A parameter-efficient fine-tuning pipeline adapting Meta's LLaMA-2 with 4-bit NormalFloat quantization on consumer GPU hardware.",
    detail:
      "End-to-end PEFT of LLaMA-2 using QLoRA. NF4 quantization via BitsAndBytes plus low-rank adapters on attention projections cut VRAM needs from ~28GB to under 10GB.",
    tech: ["Python", "PyTorch", "Hugging Face", "PEFT", "QLoRA", "BitsAndBytes", "TRL"],
    highlights: [
      "4-bit NF4 quantization with double quantization and paged AdamW, fitting a 7B model under 10GB VRAM",
      "LoRA on q_proj, k_proj, v_proj, o_proj with rank r=64 and alpha=16",
      "Supervised fine-tuning with TRL SFTTrainer, sequence packing and gradient checkpointing",
      "Adapter merging and quantization-aware inference for local deployment",
    ],
    repo: "https://github.com/SMIT-LIMBASIYA/llama2-qlora-finetune",
  },
  {
    id: "profit-pilot",
    title: "Profit-Pilot",
    sub: "RL crypto portfolio manager",
    categories: ["Reinforcement Learning"],
    description:
      "A research-grade reinforcement-learning framework for multi-asset cryptocurrency portfolio management using Binance data.",
    detail:
      "Implements OHLCV ingestion, technical feature engineering, a custom Gymnasium trading environment, PPO and recurrent PPO training, risk controls and held-out evaluation.",
    tech: ["Python", "Gymnasium", "PPO", "Recurrent PPO", "LSTM"],
    highlights: [
      "BTC/USDT and ETH/USDT with fees, slippage and drawdown limits",
      "Local and Colab training pipelines, checkpoints and tests",
      "PPO test: 1.79% return and 9.55% max drawdown vs -17.99% equal-weight benchmark",
    ],
    repo: "https://github.com/D-vyesh/Profit-Pilot",
  },
  {
    id: "whatsapp-agent",
    title: "WhatsApp Order Agent",
    sub: "Inventory and orders over WhatsApp",
    categories: ["Chatbot", "Generative AI", "Backend"],
    description:
      "A conversational agent that lets customers browse products, check stock and place orders on WhatsApp in plain language.",
    detail:
      "A Flask webhook receives WhatsApp messages through Twilio and hands them to a stateful LangGraph agent running GPT-4o-mini. The agent calls LangChain tools that read and update a PostgreSQL inventory, and keeps a separate conversation memory for each customer's phone number.",
    tech: [
      "Python",
      "Flask",
      "LangGraph",
      "LangChain",
      "OpenAI",
      "Twilio",
      "PostgreSQL",
      "SQLAlchemy",
    ],
    highlights: [
      "Stateful LangGraph agent (StateGraph with MemorySaver) with multi-turn tool calling",
      "Tools to list products, show details, check stock and place orders with UUID tracking IDs",
      "Order placement updates the inventory in a transaction that rolls back on failure",
      "Conversation state kept separate for each sender's phone number",
    ],
    repo: "https://github.com/SMIT-LIMBASIYA/chat-support-agent",
  },
  {
    id: "digit-net",
    title: "Neural Digits",
    sub: "A neural network from scratch, visualized",
    categories: ["Machine Learning"],
    description:
      "A handwritten-digit classifier written in plain NumPy, with an interactive page where you draw a digit and watch every neuron fire.",
    detail:
      "The forward pass, backpropagation and the Adam optimizer are written out by hand, with no PyTorch or TensorFlow. The 64 → 32 → 16 → 10 network (2,778 parameters) trains in about a second on scikit-learn's 8×8 digits. The browser page loads the saved weights and can replay every epoch of training.",
    tech: ["Python", "NumPy", "scikit-learn", "JavaScript", "pytest"],
    highlights: [
      "Hand-written forward pass, backpropagation and Adam, checked against numerical gradients",
      "96.94% test accuracy after 45 epochs in the example run",
      "Draw a digit to see activations, the prediction, confidence, loss and raw logits",
      "Training replay: scrub through every epoch and each panel switches to that epoch's weights",
      "Confusion matrix, loss and accuracy curves, and an output-weight heatmap",
    ],
    repo: "https://github.com/SMIT-LIMBASIYA/digit-net-visualizer",
  },
  {
    id: "amazon-analytics",
    title: "Amazon Sales Analytics",
    sub: "Pricing and review insights",
    categories: ["Data", "Machine Learning"],
    description:
      "A modular Python pipeline for pricing, discount elasticity, review behavior, revenue and sales seasonality.",
    detail:
      "Reusable cleaning and analysis modules plus automated visual reporting for product performance, review engagement, discount dynamics and monthly category trends.",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    highlights: [
      "Reusable product, review, monthly and master analysis pipelines",
      "Currency, rating, discount and review-count normalization",
      "Automated high-resolution visual reports and documented EDA findings",
    ],
    repo: "https://github.com/SMIT-LIMBASIYA/Amazon-Sales-Analytics-insights",
  },
  {
    id: "uber-db",
    title: "Uber Ride-Sharing Database",
    sub: "BCNF PostgreSQL schema",
    categories: ["Data", "Backend"],
    description: "A BCNF-compliant PostgreSQL schema modeling an Uber-like ride-sharing platform.",
    detail:
      "Models users, drivers, rides, vehicles, ratings, payments, promotions, acceptances and cancellations, with normalization documentation and a relational diagram.",
    tech: ["PostgreSQL", "SQL", "BCNF", "Data modeling"],
    highlights: [
      "Normalized schema for core ride-sharing entities",
      "DDL and generated-data scripts for realistic SQL exploration",
      "Relational diagram and BCNF design documentation",
    ],
    repo: "https://github.com/SMIT-LIMBASIYA/uber-ride-sharing-database",
  },
];

/** Projects in the given order, looked up by id. */
const pick = (ids: string[]) => ids.flatMap((id) => projects.filter((p) => p.id === id));

/** The two project cards on the home page. */
export const homeProjects = pick(["capitalup-ai", "dbuddy"]);

/** The footer's Featured links. */
export const footerProjects = pick(["capitalup-ai", "dbuddy", "neuroroute"]);

export const focus = [
  {
    title: "Backend systems",
    copy: "Order-matching engines, REST APIs, WebSockets, Redis and PostgreSQL.",
    tags: ["Node.js", "Express.js", "WebSockets", "Redis", "PostgreSQL"],
  },
  {
    title: "Generative AI",
    copy: "Adaptive model routing, RAG pipelines, LangGraph agents and QLoRA fine-tuning.",
    tags: ["RAG", "Semantic cache", "LangGraph", "Qdrant", "QLoRA / PEFT"],
  },
  {
    title: "Machine learning",
    copy: "PyTorch, forecasting, reinforcement learning and evaluation.",
    tags: ["PyTorch", "SARIMAX", "PPO", "LSTM", "Scikit-learn"],
  },
];

export const skills = [
  { id: "languages", title: "Languages", items: ["C++", "Python", "JavaScript", "SQL"] },
  {
    id: "backend",
    title: "Backend & APIs",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "WebSockets", "Webhooks"],
  },
  {
    id: "data",
    title: "Data & distributed systems",
    items: ["PostgreSQL", "MongoDB", "Redis", "Redis Pub/Sub", "Apache Kafka"],
  },
  {
    id: "genai",
    title: "Generative AI & LLMs",
    items: [
      "LLM Fine-Tuning",
      "QLoRA / PEFT",
      "Hugging Face",
      "LangChain",
      "LangGraph",
      "RAG Pipelines",
      "RAG Evaluation",
      "Vector Databases",
      "Prompt Engineering",
    ],
  },
  {
    id: "ml",
    title: "Machine learning",
    items: [
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "TensorFlow",
      "XGBoost",
      "Feature Engineering",
      "Time-Series Forecasting",
      "Model Evaluation",
    ],
  },
  {
    id: "dl",
    title: "Deep learning",
    items: [
      "Neural Networks",
      "Transformers",
      "BitsAndBytes (4-bit)",
      "TRL / SFTTrainer",
      "Reinforcement Learning (PPO)",
      "LSTM / RNN",
    ],
  },
  {
    id: "tools",
    title: "Tools & deployment",
    items: ["Git", "GitHub", "Docker", "Postman", "Jest", "Stryker", "AWS EC2", "VS Code"],
  },
  {
    id: "ai-dev",
    title: "AI-assisted development",
    items: ["Codex", "Claude", "Cursor", "GitHub Copilot", "Antigravity"],
  },
];

/**
 * University coursework. Kept out of `skills` on purpose, so it is not counted in the
 * tool totals; the Skills page lists it last.
 */
export const coursework = {
  id: "coursework",
  title: "Coursework",
  items: [
    "Object-Oriented Programming",
    "Data Structures & Algorithms",
    "Operating Systems",
    "Computer Networks",
    "Database Management Systems",
    "Machine Learning",
    "Reinforcement Learning",
    "Applied Forecasting Methods",
    "Internet of Things",
    "Software Engineering",
  ],
};

export const experience = [
  {
    period: "May – July 2026",
    role: "AI/ML Intern",
    place: "InternPe, remote",
    copy: "Learning machine learning from basic to advanced level and building hands-on projects.",
  },
  {
    period: "2024 – Present",
    role: "Vice Captain & Mentor",
    place: "DAU College Cricket Team",
    copy: "Supports team leadership, match preparation and coordination alongside academic and development work.",
  },
  {
    period: "December 2024",
    role: "Group Leader",
    place: "Rural Development Internship, Bolbala Charitable Trust, Rajkot",
    copy: "Led a student team and coordinated ground-level activities during the internship.",
  },
];

export const education = [
  {
    period: "2023 – 2027",
    title: "B.Tech in Information and Communication Technology",
    place: "Dhirubhai Ambani University, Gandhinagar",
    detail: "CGPA 7.13 / 10",
  },
  {
    period: "2022 – 2023",
    title: "Higher Secondary Education, Class XII",
    place: "Aashadeep IIT, GHSEB, Surat",
    detail: "83.53%",
  },
  {
    period: "2020 – 2021",
    title: "Secondary Education, Class X",
    place: "Sadhna Niketan Vidhyalay, GSEB, Surat",
    detail: "88.33%",
  },
];

export const achievements = [
  `Solved ${me.leetcodeSolved}+ data structures and algorithms problems on LeetCode.`,
  "Secured 98.98 percentile in JEE Main.",
];

export const languages = [
  { name: "Gujarati", level: "Native", score: 5 },
  { name: "English", level: "Fluent", score: 4 },
  { name: "Hindi", level: "Fluent", score: 4 },
  { name: "Spanish", level: "Basic", score: 2 },
];

export const interests = ["Cricket", "Running", "Travel", "Movies", "Problem solving"];
