"use client";

import { useState, useRef, useEffect } from "react";
import { siteConfig } from "@/data/site-config";

export default function OrderButton({ productName }: { productName: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const message = `Salam, "${productName}" məhsulu ilə maraqlanıram.`;
  const waMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${waMessage}`;
  const instagramDmUrl = `https://ig.me/m/${siteConfig.instagramHandle}`;

  async function handleInstagramClick() {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      // clipboard uğursuz olsa belə, DM-i yenə açırıq
    }
    setCopied(true);
    setOpen(false);
    window.open(instagramDmUrl, "_blank", "noopener,noreferrer");
    setTimeout(() => setCopied(false), 4000);
  }

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((v) => !v)} className="inline-flex w-full items-center justify-center gap-2 rounded-snap bg-oxblood px-5 py-2.5 font-body text-sm font-medium text-cream transition-transform hover:scale-[1.02] hover:bg-oxbloodLight active:scale-95">
        <span className="snap-dot" />
        Sifariş ver
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-10 mt-2 overflow-hidden rounded-lg border border-gold/50 bg-card shadow-xl">
          <button onClick={handleInstagramClick} className="block w-full px-4 py-3 text-left font-body text-sm text-ink transition-colors hover:bg-cream">
            Instagram DM ilə
          </button>
          <div className="h-px bg-gold/20" />
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block px-4 py-3 font-body text-sm text-ink transition-colors hover:bg-cream">
            WhatsApp ilə
          </a>
        </div>
      )}

      {copied && (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 rounded-lg border border-goldLight/50 bg-navy px-4 py-3 text-center font-body text-xs text-cream shadow-xl">
          Mesaj kopyalandı — Instagram-da yapışdır və göndər
        </div>
      )}
    </div>
  );
}