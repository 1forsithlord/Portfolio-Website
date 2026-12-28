export interface Skill {
  label: string;
  /**
    Stack entries from projects.ts that back this skill up. A unit test checks each one exists in
    at least one project, so a tag cannot claim something the projects do not show. Leave it out
    only for a skill that comes from this site itself rather than a project.
  */
  evidence?: readonly string[];
}

export const skills: readonly Skill[] = [
  { label: "AI agents", evidence: ["Multi-agent", "AI agents"] },
  { label: "LLM tooling", evidence: ["LangChain", "LangGraph", "Ollama"] },
  { label: "Machine learning", evidence: ["Machine Learning", "PyTorch", "LoRA"] },
  { label: "Agent security", evidence: ["Security"] },
  { label: "Python", evidence: ["Python"] },
  { label: "PHP and MariaDB", evidence: ["PHP", "MariaDB"] },
  { label: "Go", evidence: ["Go"] },
  { label: "TypeScript, Astro and React" },
];
