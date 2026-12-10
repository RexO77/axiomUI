// design-system: strict
import Image, { type StaticImageData } from "next/image";

import { ArrowUpRight } from "@/components/ui/icons";
import rauno from "@/data/vault-artwork/site-previews/rauno-freiberg.webp";
import maggie from "@/data/vault-artwork/site-previews/maggie-appleton.webp";
import refactoring from "@/data/vault-artwork/site-previews/steve-schoger.webp";
import type { VaultPerson } from "@/data/vault";

// These sites disallow cross-origin frames. Link the locally saved preview to the original.
const snapshots: ReadonlyMap<string, StaticImageData> = new Map([
  ["https://rauno.me", rauno],
  ["https://maggieappleton.com", maggie],
  ["https://www.refactoringui.com", refactoring],
]);

export function PersonWebsite({ person }: { person: VaultPerson }) {
  const site = person.links[0];
  const snapshot = snapshots.get(site.href);
  const title = `${person.title} · ${site.label}`;
  return (
    <section className="vt-website" aria-label={title}>
      <header>
        <h2>Website</h2>
        <a href={site.href} target="_blank" rel="noreferrer">
          {site.label}<ArrowUpRight aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
      </header>
      {snapshot ? (
        <a href={site.href} target="_blank" rel="noreferrer" aria-label={`Open ${site.label} in a new tab`}>
          <Image src={snapshot} alt={`Preview of ${site.label}`} unoptimized />
        </a>
      ) : (
        <iframe src={site.href} title={title} loading="lazy" referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
      )}
    </section>
  );
}
