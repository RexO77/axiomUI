// design-system: strict
import type { Metadata } from "next";

import { rules } from "@/data/ui-logic";
import { siteConfig } from "@/lib/site";

const ruleCount = rules.length;
const description = `Explore ${ruleCount} UI design rules with live Do and Don’t previews, from typography and layout to motion and accessibility.`;
/* The site's social card (src/app/opengraph-image.tsx), named here because this page sets its own openGraph. */
const card = { url: "/opengraph-image", width: 1200, height: 630, type: "image/png", alt: "Axiom UI: UI design rules with live Do and Don’t previews" };

/*
 * The homepage: the rules' collection. Its default title and the site-wide
 * JSON-LD (website, organization, person) come from the root layout; the
 * claims about rules live here, so no other section of the site makes them.
 */
export const metadata: Metadata = {
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.origin,
    title: "UI design rules · Axiom UI",
    description,
    siteName: "Axiom UI",
    images: [card],
  },
  twitter: {
    card: "summary_large_image",
    title: "UI design rules · Axiom UI",
    description,
    images: [card],
  },
};

const collection = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${siteConfig.origin}/#collection`,
  url: siteConfig.origin,
  name: "UI design rules",
  description,
  isPartOf: { "@id": `${siteConfig.origin}/#website` },
  about: { "@type": "Thing", name: "User interface design" },
  numberOfItems: ruleCount,
};

/** The wall is the @wall slot and CatalogApp owns the view, so the page slot holds only the collection's structured data. */
export default function GalleryPage() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />;
}
