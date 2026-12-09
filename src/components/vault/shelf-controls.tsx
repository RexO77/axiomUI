// design-system: strict
"use client";

import { useEffect, useState } from "react";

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

  function move(direction: number) {
    const track = document.getElementById(trackId);
    if (track) track.scrollBy({ left: direction * track.clientWidth * 0.85 });
  }

  if (edges.first && edges.last) return null;
  return (
    <div className="vt-shelf-controls">
      <button type="button" aria-controls={trackId} aria-label={`Scroll ${title} left`} disabled={edges.first} onClick={() => move(-1)}><ChevronLeft /></button>
      <button type="button" aria-controls={trackId} aria-label={`Scroll ${title} right`} disabled={edges.last} onClick={() => move(1)}><ChevronRight /></button>
    </div>
  );
}
