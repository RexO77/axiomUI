"use client";

import { useId, useRef, useState, type ReactNode, type Ref } from "react";

import { categoryShort } from "@/data/taxonomy";
import { CategoryIcon } from "@/components/ui/category-icon";
import { ArrowRight, ArrowUpRight, ChevronDown, CreditCard, Download, FileText, Layers, LayoutGrid, Monitor, Palette, Pencil, Search, SquareTerminal, Users } from "@/components/ui/icons";
import { skillCatalog, skillRules, skillsTreeUrl, type SkillSpec } from "@/lib/skills/catalog";
import { findGenre, genres } from "@/lib/skills/genres";

import { SkillInstallCommand } from "./skill-install-command";

const tasks: Record<string, { title: string; description: string; prompt: string }> = {
  axiomui: {
    title: "Rule reference",
    description: "Ask your agent to compare two designs and explain which rules support its choice.",
    prompt: "Which Axiom UI rules apply to this signup form, and why?",
  },
  "axiomui-audit": {
    title: "Design audit",
    description: "Get a prioritized review of an existing interface. Each finding names the location, the rule it breaks and a suggested fix.",
    prompt: "Review this signup form. Cite the rule behind each finding and leave the code as it is.",
  },
  "axiomui-direction": {
    title: "Design direction",
    description: "Have your agent read the product and its competitors, pick a design language that fits its market, record it in DESIGN.md and route the build.",
    prompt: "Give this product a design direction that fits its market, then apply it to the homepage.",
  },
  "axiomui-website-upgrade": {
    title: "Website upgrade",
    description: "Have your agent fix an interface in code and check the changes against the rules.",
    prompt: "Improve this signup form in code, then verify the changes at desktop and phone widths.",
  },
};

const domainPrompts: Record<string, string> = {
  typography: "Check the line height, line length and text alignment on this settings page.",
  layout: "Check how this two-column layout behaves when the viewport narrows.",
  color: "Check the contrast of these controls against their backgrounds in both themes.",
  components: "Is it clear how to confirm the change or close the dialog?",
  forms: "Check whether this signup form keeps its labels and gives useful feedback after an error.",
  system: "Review the loading, empty, and error states of this activity feed.",
  mobile: "Check whether Pay clears the system bar after rotating the phone.",
  motion: "Review this panel’s opening and closing transitions, including reduced motion.",
  accessibility: "Walk through this checkout with the keyboard and identify any unreachable actions.",
};

const groups = [
  { label: "By task", items: skillCatalog.filter(skill => skill.group === "core") },
  { label: "By topic", items: skillCatalog.filter(skill => skill.group === "domain") },
  { label: "By product", items: skillCatalog.filter(skill => skill.group === "direction") },
];

const genreIcons: Record<string, typeof Layers> = {
  saas: LayoutGrid,
  marketing: Monitor,
  commerce: CreditCard,
  content: FileText,
  portfolio: Users,
};

function labelOf(skill: SkillSpec) {
  return (skill.categoryId && categoryShort[skill.categoryId]) || tasks[skill.name]?.title || skill.title;
}

function SkillMark({ skill }: { skill?: SkillSpec }) {
  if (skill?.categoryId) return <CategoryIcon categoryId={skill.categoryId} className="size-4" />;
  const Icon = !skill ? SquareTerminal
    : skill.genreId ? genreIcons[skill.genreId] ?? Layers
    : skill.template === "axiomui-direction" ? Palette
    : skill.template === "axiomui-audit" ? Search
    : skill.template === "axiomui-website-upgrade" ? Pencil
    : Layers;
  return <Icon aria-hidden="true" />;
}

type Props = {
  closeButton: ReactNode;
  headingRef: Ref<HTMLHeadingElement>;
  onPreview: () => void;
  announce: (message: string) => void;
  skillPath: string;
};

export function SkillsBrowser({ closeButton, headingRef, onPreview, announce, skillPath }: Props) {
  const [selected, setSelected] = useState("axiomui");
  const groupName = useId();
  const details = useRef<HTMLDivElement>(null);
  const skill = skillCatalog.find(item => item.name === selected);
  const task = skill && tasks[skill.name];
  const prompt = task?.prompt ?? (skill?.categoryId && domainPrompts[skill.categoryId]) ?? (skill?.genreId && findGenre(skill.genreId)?.prompt);
  function choose(name: string) {
    setSelected(name);
    details.current?.scrollTo({ top: 0 });
  }
  function option(item?: SkillSpec) {
    const value = item?.name ?? "";
    return (
      <label key={value} className="skill-option">
        <input type="radio" name={groupName} value={value} checked={value === selected} onChange={() => choose(value)} />
        <SkillMark skill={item} />
        <span>{item ? labelOf(item) : "Choose in terminal"}</span>
      </label>
    );
  }
  return (
    <>
      <header className="skill-toolbar">
        <SquareTerminal aria-hidden="true" />
        <h2 ref={headingRef} tabIndex={-1} id="skills-index-title">Agent skills</h2>
        <a className="skill-action skill-source-link" href={skillsTreeUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" /></a>
        {closeButton}
      </header>
      <div className="skill-browser">
        <fieldset className="skill-list">
          <legend className="sr-only">Choose a skill</legend>
          {groups.map(group => (
            <div key={group.label} className="skill-group">
              <h3>{group.label}</h3>
              {group.items.map(item => option(item))}
            </div>
          ))}
          <div className="skill-terminal-option">{option()}</div>
        </fieldset>
        <label className="skill-picker-select">
          <span>Choose a skill</span>
          <select value={selected} onChange={event => choose(event.target.value)}>
            {groups.map(group => (
              <optgroup key={group.label} label={group.label}>
                {group.items.map(item => <option key={item.name} value={item.name}>{labelOf(item)}</option>)}
              </optgroup>
            ))}
            <option value="">Choose in terminal</option>
          </select>
          <ChevronDown aria-hidden="true" />
        </label>
        <div className="skill-details" ref={details} role="region" aria-labelledby="skill-detail-title">
          <div className="skill-overview">
            <div className="skill-meta"><SkillMark skill={skill} />{!skill ? "Interactive installer"
              : skill.template === "axiomui-direction" ? `${genres.length} genre playbooks`
              : skill.genreId ? `${skillRules(skill).length} cited rules`
              : `${skillRules(skill).length} rules`}</div>
            <h3 id="skill-detail-title">{skill ? labelOf(skill) : "Choose in terminal"}</h3>
            <p>{task?.description ?? skill?.summary ?? "Run the installer to choose which skills to add and which coding agents can use them."}</p>
          </div>
          {prompt && <section className="skill-example">
            <h4>Try asking your agent</h4>
            <p>{prompt}</p>
          </section>}
          <SkillInstallCommand skill={skill} announce={announce} />
        </div>
      </div>
      <footer className="skill-footer">
        <button type="button" className="skill-action" onClick={onPreview}>Preview the playbook<ArrowRight aria-hidden="true" /></button>
        <a href={skillPath} download="SKILL.md" className="skill-action"><Download aria-hidden="true" />Download playbook</a>
      </footer>
    </>
  );
}
