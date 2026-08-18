"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({
  images,
  swatchFrom,
  swatchTo,
  name,
}: {
  images: string[];
  swatchFrom: string;
  swatchTo: string;
  name: string;
}) {
  const [active, setActive] = useState(0);
  const hasImages = images.length > 0;

  return (
    <div>
      <div
        className="leather-swatch relative aspect-square w-full overflow-hidden rounded-xl border border-ink/10"
        style={
          {
            "--swatch-a": swatchFrom,
            "--swatch-b": swatchTo,
          } as React.CSSProperties
        }
      >
        {hasImages ? (
          <Image
            src={images[active]}
            alt={name}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
            <span className="snap-dot" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-cream/70">
              Şəkil tezliklə
            </span>
          </div>
        )}
      </div>

      {hasImages && images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">
          {images.map((img, i) => (
            <button
              key={img + i}
              onClick={() => setActive(i)}
              className={`relative aspect-square overflow-hidden rounded-lg border transition-colors ${
                active === i
                  ? "border-gold"
                  : "border-ink/10 hover:border-gold/50"
              }`}
            >
              <Image src={img} alt={`${name} ${i + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}