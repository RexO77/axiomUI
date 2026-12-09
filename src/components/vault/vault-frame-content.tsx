// design-system: strict
import Image, { type StaticImageData } from "next/image";
import type { VaultEntry } from "@/data/vault";

export function VaultFrameContent({ entry, artwork }: { entry: VaultEntry; artwork?: StaticImageData }) {
  const image = entry.image ?? artwork;
  if (!image) return <span className="vt-take">{entry.take}</span>;
  return (
    <span className="vt-object">
      <Image src={image.src} width={image.width} height={image.height} alt="" unoptimized draggable={false} />
    </span>
  );
}
