import type { StaticImageData } from "next/image";
import type { VaultEntry } from "@/data/vault";
import sources from "@/data/vault-artwork/sources.json";
import { entryShelfId } from "./vault";

export type VaultArtwork = ReadonlyMap<string, StaticImageData>;

/** Resolved while rendering the static Vault pages. The browser receives only the local, content-hashed image URLs. */
export async function loadVaultArtwork(entries: readonly VaultEntry[]): Promise<VaultArtwork> {
  const illustrated = entries.filter((entry) => Object.hasOwn(sources, entry.id));
  return new Map(await Promise.all(illustrated.map(async (entry) => {
    const { default: image } = await import(`../data/vault-artwork/${entryShelfId(entry)}/${entry.id}.webp`);
    return [entry.id, image] as const;
  })));
}
