// design-system: strict
"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { ChevronLeft, ChevronRight } from "@/components/ui/icons";

export function ShelfControls({ trackId, title }: { trackId: string; title: string }) {
  const [edges, setEdges] = useState({ first: true, last: true });
  useEffect(() => {
    const track = document.getElementById(trackId);
    if (!track) return;
    const measure = () => {
      const first = track.scrollLeft <= 1;
      const last = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      setEdges((old) => old.first === first && old.last === last ? old : { first, last });
    };
    const resize = new ResizeObserver(measure);
    resize.observe(track);
    track.addEventListener("scroll", measure, { passive: true });
    return () => {
      resize.disconnect();
      track.removeEventListener("scroll", measure);
    };
  }, [trackId]);

  // Where a page move is headed while the shelf glides there (smooth scrolling); cleared when it lands.
  const heading = useRef<number | null>(null);
  function move(direction: number) {
    const track = document.getElementById(trackId);
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    heading.current = Math.min(max, Math.max(0, track.scrollLeft + direction * track.clientWidth * 0.85));
    track.addEventListener("scrollend", () => { heading.current = null; }, { once: true });
    track.scrollBy({ left: direction * track.clientWidth * 0.85 });
  }

  /*
   * Tab from the last control enters the shelf at the first card in view, not the first card on
   * the shelf: focusing that would scroll the shelf back to its start and undo the paging.
   */
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
    const enabled = event.currentTarget.querySelectorAll<HTMLButtonElement>("button:enabled");
    const track = document.getElementById(trackId);
    if (!track || document.activeElement !== enabled[enabled.length - 1]) return;
    const cards = Array.from(track.querySelectorAll<HTMLAnchorElement>("a[href]"));
    if (cards.length < 2) return;
    // Card starts along the shelf; the shelf snaps a card's start to its leading edge, so take the card nearest that edge.
    const origin = track.getBoundingClientRect().left - track.scrollLeft;
    const starts = cards.map((card) => card.getBoundingClientRect().left - origin);
    const edge = (heading.current ?? track.scrollLeft) + starts[0];
    const nearest = starts.reduce((best, at, index) => Math.abs(at - edge) < Math.abs(starts[best] - edge) ? index : best, 0);
    if (nearest === 0) return;
    const first = cards[nearest];
    event.preventDefault();
    first.focus({ preventScroll: true });
  }

  if (edges.first && edges.last) return null;
  return (
    <div className="vt-shelf-controls" onKeyDown={onKeyDown}>
      <button type="button" aria-controls={trackId} aria-label={`Scroll ${title} left`} disabled={edges.first} onClick={() => move(-1)}><ChevronLeft /></button>
      <button type="button" aria-controls={trackId} aria-label={`Scroll ${title} right`} disabled={edges.last} onClick={() => move(1)}><ChevronRight /></button>
    </div>
  );
}
