import { describe, expect, it } from "vitest";
import { CATEGORY_OF, milestones } from "@/content/milestones";
import { projects } from "@/content/projects";

// The roadmap entries that must exist for these projects, each linking to its case study.
const ROADMAP_PROJECTS = [
  "langchain-multiagent-research",
  "blog-creation-pipeline",
  "ai-agent-security-labs",
  "km-wachter-modernization",
  "product-master",
];

describe("roadmap content", () => {
  it("has unique ids and valid YYYY-MM months", () => {
    const ids = milestones.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of milestones) {
      expect(item.start).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
      if (item.end !== undefined) {
        expect(item.end).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
        expect(item.end >= item.start).toBe(true);
      }
    }
  });

  it("puts every type in a filter category", () => {
    for (const item of milestones) expect(CATEGORY_OF[item.type]).toBeDefined();
  });

  it("is sorted newest first, with open-ended entries on top", () => {
    const keys = milestones.map((item) => `${item.end ?? "9999-12"}|${item.start}`);
    expect(keys).toEqual([...keys].sort().reverse());
  });

  it("links project entries to a case study page that exists", () => {
    const slugs = new Set(projects.map((project) => project.slug));
    for (const item of milestones) {
      const match = item.href?.match(/^\/projects\/([^/#]+)$/);
      if (match) expect(slugs.has(match[1] as string), item.id).toBe(true);
    }
  });

  it.each(ROADMAP_PROJECTS)("has one entry for %s that links to its case study and its source", (slug) => {
    const project = projects.find((p) => p.slug === slug);
    expect(project).toBeDefined();
    const entries = milestones.filter((item) => item.href === `/projects/${slug}`);
    expect(entries).toHaveLength(1);
    expect(entries[0]?.title).toBe(project?.title);
    if (project?.repoUrl) expect(entries[0]?.links?.map((link) => link.href)).toContain(project.repoUrl);
  });
});
