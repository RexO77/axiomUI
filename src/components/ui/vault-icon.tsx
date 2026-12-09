// design-system: strict
import { Book, Library, News, PaintBoard, Podcast, Star, Tv, UserGroup, type AppIcon } from "@/components/ui/icons";
import type { VaultShelfIcon } from "@/data/vault";

import { cn } from "@/lib/utils";

/*
 * The Vault's shelf icons, the counterpart of CategoryIcon. They carry no
 * color: color on the rail belongs to the rule categories, so a shelf
 * reads in the muted ink every other quiet glyph uses.
 */
const shelfIcons: Record<VaultShelfIcon, AppIcon> = {
  start: Star,
  people: UserGroup,
  work: PaintBoard,
  books: Book,
  channels: Tv,
  podcasts: Podcast,
  newsletters: News,
};

/** The Vault itself, for the rail's row and the phone menu. */
export const VaultMark = Library;

/**
 * `className` replaces the default 18px size, as in CategoryIcon. `inherit`
 * drops the muted ink, so the glyph takes the ink of the row that holds it
 * (the rail's rows, which brighten on hover and when current).
 */
export function VaultIcon({ icon, className = "size-[18px]", inherit = false }: { icon: VaultShelfIcon; className?: string; inherit?: boolean }) {
  const Icon = shelfIcons[icon];
  return <Icon aria-hidden="true" className={inherit ? className : cn("text-ink-muted", className)} strokeWidth={1.8} />;
}
