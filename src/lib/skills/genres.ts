/**
 * Product genres the direction skills curate for. Each genre has a hand-written
 * playbook in `templates/genres/<id>.md` that names the design languages that
 * genre's market actually uses, and the rules it cites. The router
 * (`axiomui-direction`) carries every playbook; each genre also ships alone.
 *
 * Client-safe: no node APIs, so the site's skills browser can list genres.
 */

export type GenreSpec = {
  id: string;
  name: string;
  /** At most 100 characters, sentence case. */
  summary: string;
  /** The trigger agents match against. No rule counts. */
  description: string;
  aliases: string[];
  /** What marks a surface as this genre, for the router's sorting table. */
  signs: string;
  /** One example request, shown in the skills browser. */
  prompt: string;
  /**
   * Rules the playbook cites, in the order they first appear. The render test
   * asserts this matches the template exactly, so a citation cannot dangle.
   */
  ruleIds: string[];
};

export const genres: GenreSpec[] = [
  {
    id: "saas",
    name: "SaaS and product UI",
    summary: "Design languages for apps, dashboards and tools, chosen by who uses them and how often.",
    description:
      "Picks and applies a design language for SaaS product UI, such as dashboards, issue trackers, admin panels, internal tools, editors and settings, so a product looks like it belongs to its market instead of a generic template. Use when building or restyling an app screen, choosing density, type, color and motion for a working tool, or when an app looks like every other dashboard.",
    aliases: ["saas", "app"],
    signs: "Behind sign-in; tables, filters, editors, settings, saved state; used daily",
    prompt: "Restyle this analytics dashboard so it feels like a tool analysts live in all day.",
    ruleIds: ["sys-9", "layout-2", "typo-7", "comp-13", "motion-17", "a11y-2", "sys-5", "form-2", "a11y-1", "comp-2", "sys-1", "sys-2", "sys-10", "sys-15", "comp-5", "sys-16", "sys-8", "layout-7", "color-4", "motion-1"],
  },
  {
    id: "marketing",
    name: "Marketing sites",
    summary: "Design languages for landing pages, homepages and launches, matched to the market they sell into.",
    description:
      "Picks and applies a design language for a marketing website, such as a product homepage, landing page, pricing page or launch page, matched to its market (developer tools, AI, fintech, consumer, hardware, enterprise or indie). Use when building or redesigning a landing page, a hero or product demo, or when a site looks like every other startup page.",
    aliases: ["marketing", "landing"],
    signs: "Hero, feature sections, pricing, sign-up or waitlist; persuades a first-time visitor",
    prompt: "Redesign this landing page for a developer tool so it stops looking like a template.",
    ruleIds: ["typo-15", "typo-2", "typo-3", "layout-13", "layout-14", "a11y-6", "comp-15", "motion-17", "comp-1", "layout-10", "typo-7", "comp-14", "motion-29"],
  },
  {
    id: "commerce",
    name: "Commerce",
    summary: "Design languages for storefronts, product pages and checkout, from single-product shops to catalogs.",
    description:
      "Picks and applies a design language for a storefront, such as a direct-to-consumer brand, single-product shop, catalog or marketplace, covering product pages, collections, cart and checkout. Use when building or restyling a shop so its products, photography and buying flow carry the brand.",
    aliases: ["commerce", "shop"],
    signs: "Products with prices, collections, cart, checkout",
    prompt: "Make this product page feel like a premium brand without slowing down checkout.",
    ruleIds: ["typo-11", "typo-15", "typo-7", "layout-13", "color-4", "mobile-19", "form-5", "comp-8", "comp-1", "layout-14", "mobile-4", "mobile-2", "form-15", "form-11", "form-12", "sys-7", "sys-15"],
  },
  {
    id: "content",
    name: "Docs and editorial",
    summary: "Design languages for documentation, publications, blogs and changelogs, built for reading.",
    description:
      "Picks and applies a design language for reading-first sites, such as documentation, editorial publications, blogs, newsletters and changelogs. Use when building or restyling a docs site, an article template or a changelog, choosing type, measure, navigation and code presentation.",
    aliases: ["content", "docs"],
    signs: "Long prose, docs navigation, code samples, articles, changelog entries",
    prompt: "Restyle our documentation so long pages are easy to read and navigate.",
    ruleIds: ["layout-2", "layout-12", "typo-2", "a11y-7", "typo-8", "color-11", "a11y-6", "sys-4", "a11y-5", "layout-13", "typo-11", "color-9"],
  },
  {
    id: "portfolio",
    name: "Portfolios",
    summary: "Design languages for personal sites, studios and case studies with a point of view.",
    description:
      "Picks and applies a design language for a personal site, portfolio, studio site or case study, where the work and a point of view must come through. Use when building or redesigning a designer or engineer portfolio, a studio homepage or a project write-up.",
    aliases: ["portfolio", "personal"],
    signs: "One person or studio, projects, case studies, about and contact",
    prompt: "Redesign my portfolio so the work leads and it doesn't look like a template.",
    ruleIds: ["typo-9", "color-8", "comp-3", "motion-17", "sys-13", "motion-12", "mobile-3", "layout-13", "motion-29"],
  },
];

export function findGenre(id: string): GenreSpec | undefined {
  return genres.find((genre) => genre.id === id);
}
