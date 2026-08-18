import { notFound } from "next/navigation";
import Link from "next/link";
import { products } from "@/data/products";
import ProductGallery from "@/components/ProductGallery";
import OrderButton from "@/components/OrderButton";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) notFound();

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <Link
          href="/products"
          className="font-mono text-xs uppercase tracking-widest text-mutedBrown transition-colors hover:text-oxblood"
        >
          ← Bütün məhsullar
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ProductGallery
            images={product.images ?? []}
            swatchFrom={product.swatchFrom}
            swatchTo={product.swatchTo}
            name={product.name}
          />

          <div>
            <h1 className="font-display text-4xl text-ink">
              {product.name}
            </h1>
            <p className="mt-4 font-body text-base leading-relaxed text-mutedBrown">
              {product.description}
            </p>

            <div className="mt-8">
              {product.price ? (
                <span className="font-mono text-lg text-gold">
                  {product.price}
                </span>
              ) : (
                <span className="font-mono text-sm text-mutedBrown">
                  Qiymət — sorğu ilə
                </span>
              )}
            </div>

            <div className="mt-6 max-w-xs">
              <OrderButton productName={product.name} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}