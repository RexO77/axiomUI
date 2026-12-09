import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { ruleAliases, rules } from "@/data/ui-logic";
import { findSkill, skillCatalog, skillDescription, skillRules } from "@/lib/skills/catalog";
import { companionInstallCommand, companions } from "@/lib/skills/companions";
import { genres } from "@/lib/skills/genres";
import { renderSkillsTree } from "@/lib/skills/render";

const genreDir = path.resolve(__dirname, "../templates/genres");
const template = (id: string) => readFileSync(path.join(genreDir, `${id}.md`), "utf8");
const ruleIdPattern = /\b(?:typo|layout|color|comp|form|sys|motion|a11y|mobile)-\d+\b/g;
const tree = renderSkillsTree();

describe("direction skills", () => {
  it("has one playbook per genre and no stray playbooks", () => {
    const files = readdirSync(genreDir).filter((file) => file.endsWith(".md")).sort();
    expect(files).toEqual(genres.map((genre) => `${genre.id}.md`).sort());
  });

  // A genre's ruleIds decide which rule files ship beside its playbook, so the
  // list must be exactly the rules the playbook cites, in the order it cites them.
  it("ships exactly the rules each playbook cites, and only live ones", () => {
    const live = new Set(rules.map((rule) => rule.id));
    for (const genre of genres) {
      const cited = [...new Set(template(genre.id).match(ruleIdPattern) ?? [])];
      expect(genre.ruleIds, genre.id).toEqual(cited);
      for (const id of cited) {
        expect(Object.hasOwn(ruleAliases, id), `${genre.id} cites retired ${id}`).toBe(false);
        expect(live.has(id), `${genre.id} cites unknown ${id}`).toBe(true);
      }
      expect(skillRules(findSkill(`axiomui-${genre.id}`)!).map((rule) => rule.id).sort()).toEqual([...cited].sort());
    }
  });

  it("gives every playbook the same decision structure", () => {
    for (const genre of genres) {
      const body = template(genre.id);
      expect(body.startsWith(`# ${genre.name}\n`), genre.id).toBe(true);
      for (const section of ["## Pick the language", "## Build order", "{{companions}}", "{{citedRules}}"]) {
        expect(body, `${genre.id} ${section}`).toContain(section);
      }
      expect(body, genre.id).toMatch(/^## Failures in agent-built /m);
      // Each language names what to study, its values, its signature and how it is faked.
      for (const marker of ["Study", "Values:", "Signature:", "Faked:"]) {
        expect(body.split(marker).length - 1, `${genre.id} ${marker}`).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("carries every genre playbook and the companion list inside the router", () => {
    const router = tree.get("skills/axiomui-direction/SKILL.md")!;
    for (const genre of genres) {
      expect(router).toContain(`\`references/genres/${genre.id}.md\``);
      const copy = tree.get(`skills/axiomui-direction/references/genres/${genre.id}.md`)!;
      const alone = tree.get(`skills/axiomui-${genre.id}/SKILL.md`)!;
      // The router's copy is the standalone playbook without its frontmatter.
      expect(alone.endsWith(copy), genre.id).toBe(true);
    }
    expect(router).toContain("`references/companions.md`");
    expect(router).toContain("`DESIGN.md`");
  });

  it("routes to the rule playbook only if it is installed", () => {
    const trigger = skillDescription(findSkill("axiomui-direction")!);
    expect(trigger).toContain("use axiomui-website-upgrade only if it is installed");
  });

  it("lists only vetted, installable companions, each tied to real genres", () => {
    const genreIds = new Set(genres.map((genre) => genre.id));
    const names = companions.map((companion) => companion.skill);
    expect(new Set(names).size).toBe(names.length);
    for (const companion of companions) {
      expect(companion.repo, companion.skill).toMatch(/^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/);
      expect(companion.skill, companion.skill).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(companion.url, companion.skill).toMatch(/^https:\/\//);
      expect(companion.verified, companion.skill).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(companion.genres.length, companion.skill).toBeGreaterThan(0);
      for (const genre of companion.genres) expect(genreIds.has(genre), `${companion.skill} ${genre}`).toBe(true);
      expect(companionInstallCommand(companion)).toBe(`npx skills add ${companion.repo} --skill ${companion.skill}`);
      // A companion must never shadow an Axiom UI skill name.
      expect(skillCatalog.some((skill) => skill.name === companion.skill), companion.skill).toBe(false);
    }
    for (const genre of genres) {
      expect(companions.some((companion) => companion.genres.includes(genre.id)), genre.id).toBe(true);
    }
  });

  // The router installs a companion only with consent. Keep that sentence in
  // every place an agent reads about companions.
  it("asks before installing a companion everywhere companions appear", () => {
    const router = tree.get("skills/axiomui-direction/SKILL.md")!;
    expect(router).toContain("install it only once they agree");
    expect(tree.get("skills/axiomui-direction/references/companions.md")).toContain("Install one only after the person agrees");
    for (const genre of genres) {
      expect(tree.get(`skills/axiomui-${genre.id}/SKILL.md`), genre.id).toContain("install it only once they agree");
    }
  });

  // What an install adds beyond instructions (a playground to npm install,
  // screenshots written outside the project) must be said before the person agrees,
  // in the standalone genre skills as much as in the router.
  it("discloses what each companion brings along wherever it is offered", () => {
    for (const companion of companions.filter((candidate) => candidate.bringsAlong)) {
      expect(tree.get("skills/axiomui-direction/references/companions.md"), companion.skill).toContain(`Brings along: ${companion.bringsAlong}`);
      for (const genre of companion.genres) {
        const skill = tree.get(`skills/axiomui-${genre}/SKILL.md`)!;
        expect(skill, `${genre} ${companion.skill}`).toContain(`Brings along: ${companion.bringsAlong}`);
        expect(skill, genre).toContain("what it brings along");
      }
    }
  });
});
