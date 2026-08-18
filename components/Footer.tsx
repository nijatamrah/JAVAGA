import { siteConfig } from "@/data/site-config";

export default function Footer() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}`;

  return (
    <footer id="elaqe" className="border-t border-gold/40 bg-forest">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="font-display text-3xl italic text-cream sm:text-4xl">
          Sualın var? Yaz, cavablayaq.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-snap border border-gold/60 px-6 py-3 font-body text-sm text-cream transition-colors hover:border-gold hover:bg-card hover:text-ink"
          >
            <span className="snap-dot" />
            Instagram — @{siteConfig.instagramHandle}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-snap border border-gold/60 px-6 py-3 font-body text-sm text-cream transition-colors hover:border-gold hover:bg-card hover:text-ink"
          >
            <span className="snap-dot" />
            WhatsApp
          </a>
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-gold/25 pt-6 font-mono text-xs text-cream/60">
          <span>
            © {new Date().getFullYear()} {siteConfig.brandName}
          </span>
          <span>Əl işi · Bakı</span>
        </div>
      </div>
    </footer>
  );
}
