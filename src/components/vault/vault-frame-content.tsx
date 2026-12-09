// design-system: strict

/*
 * What a card's frame holds, one renderer per kind. This is the only file a
 * new kind must extend.
 *
 * Phase 1 ships no images, so every kind sets its `take` in the frame: the
 * entry's one idea, in the curator's words, never a placeholder. When images
 * arrive (local, credited, decided entry by entry), a person or work shows a
 * screenshot of the work and a book its cover; the take stays the fallback.
 */

import type { VaultEntry } from "@/data/vault";

function Take({ text }: { text: string }) {
  return <span className="vt-take">{text}</span>;
}

export function VaultFrameContent({ entry }: { entry: VaultEntry }) {
  switch (entry.kind) {
    case "person":
    case "work":
    case "book":
    case "media":
      return <Take text={entry.take} />;
  }
}
