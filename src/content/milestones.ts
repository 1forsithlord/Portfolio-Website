/**
  Kinds of roadmap entry. The badge text for each one is set in RoadmapItem.astro.
*/
export type MilestoneType = "work" | "research" | "built" | "contributed" | "milestone";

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
  /** "/projects#project-<slug>" for a jump to a project card, or any URL. */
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
    id: "research-placeholder",
    type: "research",
    title: "UNKNOWN — add research title",
    org: "UNKNOWN — add lab or venue",
    start: "2026-01", // TODO: replace
    summary: "UNKNOWN — add one line on the question you studied",
    outcome: "UNKNOWN — add the result, or delete this line",
  },

  // TODO: replace (contributed)
  {
    id: "contributed-placeholder",
    type: "contributed",
    title: "UNKNOWN — add project you contributed to",
    start: "2026-01", // TODO: replace
    summary: "UNKNOWN — add one line on what you contributed",
    links: [{ label: "Pull request", href: "https://github.com/" }], // TODO: replace
  },

  // TODO: replace (milestone)
  {
    id: "milestone-placeholder",
    type: "milestone",
    title: "UNKNOWN — add milestone",
    start: "2026-01", // TODO: replace
    summary: "UNKNOWN — add one line on what happened",
  },

  // ---- Solo builds, taken from projects.ts. Summaries are written fresh, not copied. ----

  {
    id: "zero-lora",
    type: "built",
    title: "Zero-LoRA",
    start: "2026-01", // TODO: replace with the real start month
    // No end, so it shows "Present". TODO: confirm, or add an end month.
    summary:
      "Continual-learning LoRA adapters for CLIP ViT-B/16, testing whether regularizing similarity geometry keeps zero-shot accuracy.",
    outcome: "UNKNOWN — add the measured retention and task accuracy",
    href: "/projects#project-zero-lora",
    links: [{ label: "Source", href: "https://github.com/1forsithlord/zero-lora" }],
  },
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
    start: "2025-08", // TODO: replace with the real start month
    end: "2025-12", // TODO: replace with the real end month
    summary:
      "A PHP and MariaDB catalogue dashboard with filters, pagination, an add/edit modal, image upload and soft delete.",
    outcome: "UNKNOWN — add a result, such as users or a deployment, or delete this line",
    href: "/projects#project-product-master",
    links: [{ label: "Source", href: "https://github.com/1forsithlord/Product-Master" }],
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
