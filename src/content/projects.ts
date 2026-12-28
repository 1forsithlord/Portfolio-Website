export interface Project {
  /** URL-safe id, used for /projects/[slug]. Must be unique. */
  slug: string;
  title: string;
  /** One or two sentences. */
  summary: string;
  stack: readonly string[];
  /** Shown first and treated as a case study. */
  featured: boolean;
  /** Full GitHub repository URL, or null until it is filled in. */
  repoUrl: string | null;
  /** Live demo URL, or null. */
  demoUrl: string | null;
  /** YouTube video id for a demo, or null. */
  videoId: string | null;
  /** Optional metrics to show on the project card. */
  metrics?: readonly string[];
}

export const projects: readonly Project[] = [
  {
    slug: "mini-gpt",
    title: "Mini-GPT",
    summary:
      "Built a tiny GPT (Generative Pre-trained Transformer) from absolute scratch using raw PyTorch. Implemented the transformer architecture from the ground up to generate Shakespearean text.",
    stack: ["Python", "PyTorch", "Machine Learning", "Transformers"],
    featured: true,
    repoUrl: "https://github.com/1forsithlord/Mini-GPT",
    demoUrl: null,
    videoId: null,
    metrics: ["Built from scratch", "Raw PyTorch"],
  },
  {
    slug: "saarthi",
    title: "SAARTHI",
    summary:
      "A real-time dead-reckoning engine that ensures navigation when GPS fails. Fuses smartphone IMU data with a Causal Transformer, EKF, and OSM to achieve sub-3 km/h speed error and 5.6° heading error in blind, GNSS-denied environments.",
    stack: ["PyTorch", "Causal Transformer", "EKF", "Sensor Fusion", "OpenStreetMap"],
    metrics: ["2.37 km/h Speed Error", "5.6° Heading Error", "SIH 2026 Finalist"],
    featured: true,
    repoUrl: "https://github.com/1forsithlord/AI-Intelligent-Dead-Reckoning",
    demoUrl: null,
    videoId: null,
  },
  {
    slug: "zero-lora",
    title: "Zero-LoRA",
    summary:
      "Similarity-drift-regularized LoRA adaptation of CLIP ViT-B/16 for zero-shot retention. Investigating whether raw image-text similarity-geometry regularization improves the trade-off between downstream task accuracy and zero-shot retention.",
    stack: ["CLIP", "LoRA", "Continual learning", "Python", "PyTorch"],
    featured: true,
    repoUrl: "https://github.com/1forsithlord/zero-lora",
    demoUrl: null,
    videoId: null,
  },
  {
    slug: "rasengan-x-chidori",
    title: "rasengan-x-chidori",
    summary:
      "A real-time hand-tracking effects app inspired by the Rasengan and Chidori from Naruto, built in the browser with hand tracking and canvas effects.",
    stack: ["JavaScript", "Hand tracking", "Canvas"],
    featured: true,
    repoUrl: "https://github.com/1forsithlord/rasengan-x-chidori",
    demoUrl: null,
    videoId: null,
  },
  {
    slug: "water-reminder",
    title: "Water reminder",
    summary:
      "A Spider-Man-themed macOS water reminder in Go and Objective-C, forked from an open-source project and customised with a delay slider.",
    stack: ["Go", "Objective-C", "macOS"],
    featured: true,
    repoUrl: "https://github.com/1forsithlord/yash-water-reminder",
    demoUrl: null,
    videoId: null,
  },
  {
    slug: "langchain-multiagent-research",
    title: "Multi-Agent Research System",
    summary:
      "An autonomous research pipeline that searches the web, scrapes and extracts page content, writes a structured report and then critiques it. Runs on a local Ollama model with a Streamlit UI.",
    stack: ["Python", "LangChain", "Ollama", "Tavily", "Streamlit", "Multi-agent"],
    featured: true,
    repoUrl: "https://github.com/1forsithlord/Langchain_Multiagent_Research",
    demoUrl: null,
    videoId: null,
  },
  {
    slug: "blog-creation-pipeline",
    title: "Blog creation pipeline",
    summary:
      "A sequential five-agent LangGraph workflow that turns a rough blog idea into a publication-ready markdown package, using a local Ollama model and Tavily search, with a word-count quality gate before editing.",
    stack: ["Python", "LangGraph", "LangChain", "Ollama", "Tavily", "Multi-agent"],
    featured: true,
    repoUrl: "https://github.com/1forsithlord/blog-creation-pipeline",
    demoUrl: null,
    videoId: null,
  },
  {
    slug: "ai-agent-security-labs",
    title: "AI agent security lab",
    summary:
      "A ProoV guided project on hardening a practice sales assistant against five attack tests (such as prompt injection) while keeping its everyday features working.",
    stack: ["Python", "AI agents", "Security", "pytest"],
    featured: true,
    repoUrl: "https://github.com/1forsithlord/ai-agent-security-labs",
    demoUrl: null,
    videoId: null,
  },
  {
    slug: "km-wachter-modernization",
    title: "KM-Wächter modernization",
    summary:
      "A ProoV guided project on fixing hidden bugs and modernizing a legacy Python fleet-maintenance service, with a data-driven breakdown-risk analysis.",
    stack: ["Python", "pandas", "pytest", "Legacy modernization"],
    featured: true,
    repoUrl: "https://github.com/1forsithlord/km-wachter-modernization",
    demoUrl: null,
    videoId: null,
  },
  {
    slug: "product-master",
    title: "Product-Master",
    summary:
      "A PHP + MariaDB catalogue app with a single-page dashboard: category filters, pagination, an Add/Edit modal, image upload, and soft-delete.",
    stack: ["PHP", "MariaDB", "JavaScript"],
    featured: true,
    repoUrl: "https://github.com/1forsithlord/Product-Master",
    demoUrl: null,
    videoId: null,
  },
  {
    slug: "finsense",
    title: "FinSense",
    summary:
      "An AI-based expense tracker built as an academic project, exploring an end-to-end multi-model pipeline for multimodal expense intelligence.",
    stack: ["Multimodal", "Expense intelligence"],
    featured: false,
    repoUrl: null,
    demoUrl: null,
    videoId: null,
  },
  {
    slug: "pygame-chess",
    title: "Pygame chess",
    summary: "A chess game written in Python and Pygame.",
    stack: ["Python", "Pygame"],
    featured: false,
    repoUrl: null,
    demoUrl: null,
    videoId: null,
  },
];

const seen = new Set<string>();
for (const project of projects) {
  if (seen.has(project.slug)) {
    throw new Error(`Duplicate project slug: ${project.slug}`);
  }
  seen.add(project.slug);
}
