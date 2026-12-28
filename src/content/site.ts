export const site = {
  name: "Yash Pratap Singh",
  brand: "~/Yash-Pratap",
  role: "Final-year computer science student",
  tagline:
    "I build AI agents, machine learning research and full-stack apps. Right now that means multi-agent research tooling, agent security, Zero-LoRA, and a software development internship.",
  /** Page meta description. */
  description:
    "Yash Pratap Singh is a final-year computer science student building AI agents, machine learning research, full-stack apps and systems projects.",
  githubUsername: "1forsithlord",
  githubUrl: "https://github.com/1forsithlord",
  /**
    Used by scripts/fetch-leetcode.mjs to build the LeetCode section on the About page.
    Set it to "" to hide that section until you want it back.
  */
  leetcodeUsername: "TheYash07",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
