import { describe, expect, it } from "vitest";
import { activity } from "@/content/activity";
import { milestones } from "@/content/milestones";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { skills } from "@/content/skills";

describe("project content", () => {
  it("has at least one featured project", () => {
    expect(projects.some((project) => project.featured)).toBe(true);
  });

  it("uses only GitHub URLs for repos and HTTPS for demos", () => {
    for (const project of projects) {
      if (project.repoUrl !== null) expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+$/);
      if (project.demoUrl !== null) expect(project.demoUrl).toMatch(/^https:\/\//);
    }
  });

  it("has a non-empty stack for every project", () => {
    for (const project of projects) expect(project.stack.length).toBeGreaterThan(0);
  });

  it("has unique, lowercase, URL-safe slugs", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("has a title and summary for every project", () => {
    for (const project of projects) {
      expect(project.title.trim()).not.toBe("");
      expect(project.summary.trim()).not.toBe("");
    }
  });

  it("has unique repo URLs", () => {
    const repos = projects.flatMap((project) => (project.repoUrl === null ? [] : [project.repoUrl]));
    expect(new Set(repos).size).toBe(repos.length);
  });
  it("has 12 projects, 10 of them featured", () => {
    expect(projects).toHaveLength(12);
    expect(projects.filter((project) => project.featured)).toHaveLength(10);
  });
});

describe("site and skills content", () => {
  it("has a role, tagline and description", () => {
    expect(site.role.trim()).not.toBe("");
    expect(site.tagline.trim()).not.toBe("");
    expect(site.description.trim()).not.toBe("");
  });

  it("backs every skill tag with a stack entry from some project", () => {
    const stack = new Set(projects.flatMap((project) => project.stack));
    for (const skill of skills) {
      for (const term of skill.evidence ?? []) expect(stack.has(term), `${skill.label}: ${term}`).toBe(true);
    }
  });

  it("has no placeholder text in any rendered content", () => {
    const text = JSON.stringify({ site, skills, projects, milestones });
    expect(text).not.toMatch(/UNKNOWN|needs input|TODO|lorem ipsum/i);
  });
});

describe("activity content", () => {
  it("uses ISO dates for every entry", () => {
    for (const item of activity) expect(item.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("has unique ids", () => {
    const ids = activity.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
