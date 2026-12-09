import { categories, rules } from "@/data/ui-logic";
import { siteConfig } from "@/lib/site";
import { skillsCliCommand, skillsTreeUrl } from "@/lib/skills/catalog";
import { vaultShelves } from "@/data/vault";
import { entryHref, isKindShelf, shelfEntries, shelfHref, vaultCount } from "@/lib/vault";

export const dynamic = "force-static";

export async function GET() {
    const origin = siteConfig.origin;

    const lines = [
        `# Axiom UI`,
        ``,
        `An index of ${rules.length} Axiom UI design rules in ${categories.length} source categories. Each entry links to a rule and summarizes it.`,
        ``,
        `## Docs`,
        ``,
        `- [Full rule catalog](${origin}/llms-full.txt): every rule in Markdown, with examples, implementation notes and a Before you ship checklist`,
        `- [Structured data](${origin}/rules.json): every rule as JSON`,
        `- [Vault data](${origin}/vault.json): the Vault's ${vaultCount} entries as JSON`,
        ``,
        `## Agent skills`,
        ``,
        `- Install from GitHub: \`${skillsCliCommand}\` lets you choose skills and agents`,
        `- Install one skill: \`${skillsCliCommand} --skill axiomui\``,
        `- [Skill sources](${skillsTreeUrl}): the generated skills on GitHub`,
        `- [Website upgrade playbook](${origin}/skills/axiomui-website-upgrade/SKILL.md): the skill in one file, without local references`,
        ``,
        `## Source categories`,
        ``,
        ...categories.flatMap((category) => [
            `### ${category.name}`,
            ``,
            ...rules
                .filter((rule) => rule.category === category.id)
                .map((rule) => `- [${rule.title}](${origin}/rules/${rule.id}): ${rule.desc}`),
            ``,
        ]),
        `## Vault`,
        ``,
        `The people, books and shows behind the rules, each with a line on why it is here. Work by the people below is listed on their pages.`,
        ``,
        // Kind shelves only, and only entries with a page of their own: every page once.
        ...vaultShelves.filter(isKindShelf).filter((shelf) => shelf.id !== "work").flatMap((shelf) => [
            `### [${shelf.title}](${origin}${shelfHref(shelf)})`,
            ``,
            ...shelfEntries(shelf).map((entry) => `- [${entry.title}](${origin}${entryHref(entry)}): ${entry.why}`),
            ``,
        ]),
    ];

    return new Response(lines.join("\n"), {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
