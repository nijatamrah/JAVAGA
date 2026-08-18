import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "Məhsullar — JAVAGA",
};

export default function ProductsPage() {
  return (
    <div>
      {/* Başlıq zolağı — navy, homepage ilə eyni dil */}
      <section className="relative overflow-hidden bg-navy">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-goldLight">
            <span className="snap-dot" />
            Kataloq
          </span>
          <h1 className="mt-4 font-display text-4xl text-cream sm:text-5xl">
            Məhsullar
          </h1>
          <p className="mt-4 max-w-lg font-body text-sm leading-relaxed text-silver/70">
            Hər məhsul haqqında ətraflı məlumat və sifariş üçün Instagram və
            ya WhatsApp ilə əlaqə saxlayın.
          </p>
        </div>

        {/* Dalğa keçidi — homepage-dəki ilə eyni */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 text-cream">
          <svg
            viewBox="0 0 1440 120"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="block h-16 w-full sm:h-20"
          >
            <path
              d="M0,70 C320,120 1120,10 1440,60 L1440,120 L0,120 Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>

      {/* Məhsul grid-i — fildişi fon */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}