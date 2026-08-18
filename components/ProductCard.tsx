import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";
import OrderButton from "@/components/OrderButton";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col rounded-xl border border-ink/10 bg-card transition-colors hover:border-gold/50">
      <Link href={`/products/${product.id}`}>
        <div
          className="leather-swatch relative aspect-[4/5] w-full overflow-hidden rounded-t-xl"
          style={
            {
              "--swatch-a": product.swatchFrom,
              "--swatch-b": product.swatchTo,
            } as React.CSSProperties
          }
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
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
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <Link href={`/products/${product.id}`}>
            <h3 className="font-display text-lg text-ink transition-colors hover:text-oxblood">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 font-body text-sm leading-relaxed text-mutedBrown">
            {product.description}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          {product.price ? (
            <span className="font-mono text-sm text-gold">
              {product.price}
            </span>
          ) : (
            <span className="font-mono text-xs text-mutedBrown">
              Qiymət — sorğu ilə
            </span>
          )}
        </div>

        <OrderButton productName={product.name} />
      </div>
    </div>
  );
}