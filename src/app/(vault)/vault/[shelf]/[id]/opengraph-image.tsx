import { ImageResponse } from "next/og";

import { entryById, entryKindLabel, entryMeta, entryShelfId, pagedEntries, shelfById } from "@/lib/vault";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "An entry in the Axiom UI Vault";

/* Every entry's card is rendered at build time; an unknown pair is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return pagedEntries.map((entry) => ({ shelf: entryShelfId(entry), id: entry.id }));
}

// The site's dark theme, as the rule cards use it.
const CANVAS = "#0a0a0a";
const STAGE = "#111111";
const LINE = "rgba(255, 255, 255, 0.08)";
const INK = "#fafafa";
const INK_SECONDARY = "#d4d4d4";
const INK_MUTED = "#a3a3a3";

type Props = { params: Promise<{ shelf: string; id: string }> };

/*
 * The entry's card: the same anatomy as on the shelf. Its one idea set large
 * in a quiet frame, then the name and the meta line. Type only, in the
 * renderer's own face, so the card never waits on a font request.
 */
export default async function Image({ params }: Props) {
  const { id } = await params;
  const entry = entryById(id);
  if (!entry) return new ImageResponse(<div style={{ display: "flex", width: "100%", height: "100%", background: CANVAS }} />, size);
  const shelf = shelfById(entryShelfId(entry));
  const meta = entryMeta(entry);
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", padding: 64, background: CANVAS, color: INK, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 26, color: INK_MUTED, letterSpacing: 0.2 }}>
          Axiom UI · Vault · {shelf?.title ?? entryKindLabel(entry)}
        </div>
        <div style={{ display: "flex", alignItems: "center", flex: 1, marginTop: 40, padding: "48px 56px", borderRadius: 28, background: STAGE, border: `1px solid ${LINE}` }}>
          <div style={{ display: "flex", fontSize: 58, lineHeight: 1.2, fontWeight: 600, color: INK_SECONDARY, maxWidth: 900 }}>{entry.take}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 36 }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 600, color: INK }}>{entry.title}</div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 26, color: INK_MUTED }}>
            {meta.year ? `${meta.text} · ${meta.year}` : meta.text}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
