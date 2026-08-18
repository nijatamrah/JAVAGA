import Link from "next/link";
import { siteConfig } from "@/data/site-config";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-silver/15 bg-navy">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-wide text-cream"
        >
          {siteConfig.brandName}
        </Link>
        <nav className="flex items-center gap-8 font-body text-sm text-silver/80">
          <Link href="/" className="transition-colors hover:text-goldLight">
            Ana səhifə
          </Link>
          <Link
            href="/products"
            className="transition-colors hover:text-goldLight"
          >
            Məhsullar
          </Link>
          <Link
            href="/#elaqe"
            className="transition-colors hover:text-goldLight"
          >
            Əlaqə
          </Link>
        </nav>
      </div>
    </header>
  );
}