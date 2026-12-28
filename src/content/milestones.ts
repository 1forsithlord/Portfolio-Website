/**
  Kinds of roadmap entry. The badge text for each one is set in RoadmapItem.astro.
*/
export type MilestoneType = "work" | "research" | "built" | "contributed" | "milestone";

/** Groups of entry types, used by the filter bar on the roadmap page. */
export type MilestoneCategory = "internship" | "research" | "projects" | "milestones";

export const CATEGORY_OF: Record<MilestoneType, MilestoneCategory> = {
  work: "internship",
  research: "research",
  built: "projects",
  contributed: "projects",
  milestone: "milestones",
};

export const CATEGORY_LABELS: Record<MilestoneCategory, string> = {
  internship: "Internship",
  research: "Research",
  projects: "Projects",
  milestones: "Milestones",
};

export interface Milestone {
  id: string;
  type: MilestoneType;
  /** "ML Intern · Acme" or "SAARTHI". */
  title: string;
  org?: string;
  /** Start month, "YYYY-MM". */
  start: string;
  /** End month, "YYYY-MM". Leave it out to show "Present". */
  end?: string;
  /** One line: what it was. */
  summary: string;
  /** One line: a measured result. Only real numbers. */
  outcome?: string;
  /** "/projects/<slug>" for a project's case study, "/projects#project-<slug>" for its card, or any URL. */
  href?: string;
  links?: { label: string; href: string }[];
}

const entries: readonly Milestone[] = [
  // ---- Placeholders. Replace each one, or delete it. ----

  // TODO: replace (internship)
  {
    id: "ioticus-internship",
    type: "work",
    title: "Software Development Intern",
    org: "IOTICUS Software Consultancy",
    start: "2026-08", // No end date means it will show "Present" with the pulsing blue dot
    summary:
      "Working on live software development projects, focusing on software design, development, testing, deployment, and modern engineering practices.",
    // outcome: "TODO: Add what you specifically built or shipped here once you finish a project",
  },

  // TODO: replace (research)
  {
    id: "zero-lora",
    type: "research", // Changed from "built" to "research"
    title: "Zero-LoRA",
    start: "2026-09", // TODO: Replace with the actual month you started
    // No end date, so it will show "Present"
    summary:
      "Continual-learning LoRA adapters for CLIP ViT-B/16, testing whether regularizing similarity geometry keeps zero-shot accuracy.",
    href: "/projects#project-zero-lora",
    links: [{ label: "Source", href: "https://github.com/1forsithlord/zero-lora" }],
  },

  // ---- Solo builds, taken from projects.ts. Summaries are written fresh, not copied. ----

  {
    id: "saarthi",
    type: "built",
    title: "SAARTHI",
    start: "2026-01", // TODO: replace with the real start month
    end: "2026-06", // TODO: replace with the real end month
    summary:
      "A dead-reckoning engine that keeps navigation running when GPS drops, fusing phone IMU data with a causal transformer and an EKF.",
    // From the metrics in projects.ts.
    outcome: "2.37 km/h speed error · 5.6° heading error · SIH 2026 Finalist",
    href: "/projects#project-saarthi",
    links: [{ label: "Source", href: "https://github.com/1forsithlord/AI-Intelligent-Dead-Reckoning" }],
  },
  {
    id: "product-master",
    type: "built",
    title: "Product-Master",
    start: "2026-09", // GitHub: created 15 Sep 2026, last push 21 Sep 2026
    end: "2026-09",
    summary:
      "A PHP and MariaDB catalogue dashboard with filters, pagination, an add/edit modal, image upload and soft delete.",
    href: "/projects/product-master",
    links: [{ label: "Source", href: "https://github.com/1forsithlord/Product-Master" }],
  },

  // ---- Builds from the GitHub profile. Start is the month the repo was created and end is its
  // last push (both from the GitHub API), so these are real months, but edit them if the work ran longer. ----

  {
    id: "km-wachter-modernization",
    type: "built",
    title: "KM-Wächter modernization",
    start: "2026-12",
    end: "2026-12",
    summary:
      "A ProoV guided project: fix hidden bugs in a legacy Python fleet-maintenance service, modernize it and add a breakdown-risk analysis.",
    href: "/projects/km-wachter-modernization",
    links: [{ label: "Source", href: "https://github.com/1forsithlord/km-wachter-modernization" }],
  },
  {
    id: "blog-creation-pipeline",
    type: "built",
    title: "Blog creation pipeline",
    start: "2026-12",
    end: "2026-12",
    summary:
      "A five-agent LangGraph workflow that turns a rough idea into a publication-ready blog post, on a local Ollama model with Tavily search.",
    href: "/projects/blog-creation-pipeline",
    links: [{ label: "Source", href: "https://github.com/1forsithlord/blog-creation-pipeline" }],
  },
  {
    id: "ai-agent-security-labs",
    type: "built",
    title: "AI agent security lab",
    start: "2026-12",
    end: "2026-12",
    summary:
      "A ProoV guided project: harden a practice sales assistant against five attack tests while keeping its everyday features working.",
    href: "/projects/ai-agent-security-labs",
    links: [{ label: "Source", href: "https://github.com/1forsithlord/ai-agent-security-labs" }],
  },
  {
    id: "langchain-multiagent-research",
    type: "built",
    title: "Multi-Agent Research System",
    start: "2026-12",
    end: "2026-12",
    summary:
      "An autonomous pipeline that searches the web, reads the pages, writes a structured report and critiques it, with a Streamlit UI.",
    href: "/projects/langchain-multiagent-research",
    links: [{ label: "Source", href: "https://github.com/1forsithlord/Langchain_Multiagent_Research" }],
  },
];

/** Newest first. Open-ended entries (no end month) sort to the top. Ties go to the later start. */
const byRecency = (a: Milestone, b: Milestone): number => {
  const endA = a.end ?? "9999-12";
  const endB = b.end ?? "9999-12";
  if (endA !== endB) return endA < endB ? 1 : -1;
  if (a.start !== b.start) return a.start < b.start ? 1 : -1;
  return 0;
};

export const milestones: readonly Milestone[] = [...entries].sort(byRecency);
