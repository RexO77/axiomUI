// design-system: strict
// The Vault: curated entries and the shelves that show them. Pure data,
// safe for client and server. Every id is a lowercase slug and every
// cross-reference is checked by src/data/__tests__/vault.test.ts.
//
// A new shelf of existing kinds is data only. A new kind needs one type
// variant here and one frame renderer (vault-frame-content.tsx).

import { vaultBooks } from "./vault-entries/books";
import { vaultMedia } from "./vault-entries/media";
import { vaultPeople } from "./vault-entries/people";
import { vaultWorks } from "./vault-entries/works";

export const vaultKinds = ["person", "work", "book", "media"] as const; // later: "tool", "essay", "skill"
export type VaultKind = (typeof vaultKinds)[number];

/** Channels, podcasts and newsletters are one kind; each format has its own shelf. */
export const mediaFormats = ["video", "podcast", "newsletter"] as const;
export type MediaFormat = (typeof mediaFormats)[number];

type Slug = string; // /^[a-z0-9]+(?:-[a-z0-9]+)*$/, checked by test
export type IsoDate = `${number}-${number}-${number}`;

export type VaultLink = Readonly<{ label: string; href: `https://${string}` }>;

/** A local image only: next.config.ts allows no remote hosts. Phase 1 ships none. */
export type VaultImage = Readonly<{
  src: `/vault/${string}.webp` | `/vault/${string}.png`;
  width: number; // the file's real pixel size: the test reads the header
  height: number;
  alt: string; // what the image shows, never the entry's title again
  credit: string; // who made it, as shown under the image on the entry page
}>;

/** A person entry by slug, or a name for someone not curated yet. */
export type VaultName = Slug | Readonly<{ name: string }>;

type Base = Readonly<{
  id: Slug;
  kind: VaultKind;
  title: string;
  /** Why it is here, in the curator’s voice: one sentence, 60–160 characters. Required. */
  why: string;
  /** The idea to take away, shown in the frame when there is no image. 3–12 words. */
  take: string;
  /** Rules this entry informs. Exact ids, never aliases. */
  ruleIds?: readonly string[];
  links: readonly VaultLink[]; // the first is the primary destination
  image?: VaultImage;
  /** Paid or partly paid work is labelled, so the Vault never reads as a list of storefronts. */
  access?: "free" | "paid";
  added: IsoDate;
  updated?: IsoDate;
}>;

export type VaultPerson = Base & Readonly<{ kind: "person"; role: string; workIds: readonly Slug[] }>;
export type WorkMedium = "writing" | "library" | "tool" | "product" | "site" | "course" | "talk" | "typeface" | "book";
/** A year the page does not show is left out, never guessed. */
export type VaultWork = Base & Readonly<{ kind: "work"; by: readonly VaultName[]; year?: number; medium: WorkMedium }>;
export type VaultBook = Base & Readonly<{ kind: "book"; authors: readonly VaultName[]; year: number; isbn13?: string }>;
export type VaultMedia = Base & Readonly<{ kind: "media"; format: MediaFormat; host: readonly VaultName[]; episodes: readonly VaultLink[] }>;
export type VaultEntry = VaultPerson | VaultWork | VaultBook | VaultMedia;

/** Closed: VaultIcon maps each to an icon. */
export type VaultShelfIcon = "start" | "people" | "work" | "books" | "channels" | "podcasts" | "newsletters";

export type VaultShelfSource =
  | Readonly<{ kind: Exclude<VaultKind, "media"> }>
  | Readonly<{ kind: "media"; format: MediaFormat }>
  | Readonly<{ ids: readonly Slug[] }>;

export type VaultShelf = Readonly<{
  id: Slug;
  title: string; // the section h2 and page h1
  short: string; // rail, phone menu, palette group
  icon: VaultShelfIcon;
  blurb: string; // one sentence under the heading
  /** A kind shelf holds every entry of its kind, newest first. A curated shelf lists ids, in order. */
  source: VaultShelfSource;
}>;

export const vaultEntries: readonly VaultEntry[] = [...vaultPeople, ...vaultWorks, ...vaultBooks, ...vaultMedia];

/** Shelf order: Start here, People, Work, Books, Channels, Podcasts, Newsletters. */
export const vaultShelves: readonly VaultShelf[] = [
  {
    id: "start",
    title: "Start here",
    short: "Start here",
    icon: "start",
    blurb: "If you read only a few things from the Vault, read these, in this order.",
    source: {
      ids: [
        "the-design-of-everyday-things",
        "invisible-details-of-interaction-design",
        "practical-typography",
        "you-dont-need-animations",
        "refactoring-ui",
        "web-interface-guidelines",
        "dont-make-me-think",
        "magic-ink",
        "first-of-kind",
      ],
    },
  },
  {
    id: "people",
    title: "People",
    short: "People",
    icon: "people",
    blurb: "Designers and engineers whose work changes how others practice.",
    source: { kind: "person" },
  },
  {
    id: "work",
    title: "Work",
    short: "Work",
    icon: "work",
    blurb: "Essays, libraries, talks and tools by the people above, each with its reason.",
    source: { kind: "work" },
  },
  {
    id: "books",
    title: "Books",
    short: "Books",
    icon: "books",
    blurb: "Books that change how you work, from first principles to the type on the page.",
    source: { kind: "book" },
  },
  {
    id: "channels",
    title: "Channels",
    short: "Channels",
    icon: "channels",
    blurb: "Video channels where people show the work, not slides about it.",
    source: { kind: "media", format: "video" },
  },
  {
    id: "podcasts",
    title: "Podcasts",
    short: "Podcasts",
    icon: "podcasts",
    blurb: "Long conversations about how design gets made, and by whom.",
    source: { kind: "media", format: "podcast" },
  },
  {
    id: "newsletters",
    title: "Newsletters",
    short: "Newsletters",
    icon: "newsletters",
    blurb: "Writing that arrives on its own schedule and is worth the wait.",
    source: { kind: "media", format: "newsletter" },
  },
];
