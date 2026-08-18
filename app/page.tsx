import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const beliefs = [
  {
    num: "01",
    title: "Tam dəri",
    text: "Süni material yoxdur. Hər parça tikişdən əvvəl əl ilə yoxlanılır.",
  },
  {
    num: "02",
    title: "Kiçik seriya",
    text: "Toplu istehsal deyil — hər sifariş fərdi diqqətlə hazırlanır.",
  },
  {
    num: "03",
    title: "Uzun ömür",
    text: "Vaxt keçdikcə patina yaradan dəri, illərlə istifadə üçün tikilir.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Dəri seçimi",
    text: "Yalnız tam dənəli, keyfiyyətli təbii dəri seçilir — süni material istifadə olunmur.",
  },
  {
    step: "02",
    title: "Kəsim",
    text: "Hər parça əl ilə ölçülür və kəsilir, israfı minimuma endirmək üçün diqqətlə planlaşdırılır.",
  },
  {
    step: "03",
    title: "Əl ilə tikiş",
    text: "Saddle stitch texnikası ilə, iynə əl ilə keçirilərək — daha davamlı, maşın tikişindən fərqli nəticə.",
  },
  {
    step: "04",
    title: "Son yoxlama",
    text: "Hər məhsul göndərilmədən əvvəl tək-tək yoxlanılır.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero — yeganə navy sahə (kontrast üçün) */}
      <section className="grain-bg hero-glow relative overflow-hidden bg-navy">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 sm:py-32 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-8">
          <div
            className="relative z-10 animate-fade-up"
            style={{ animationDelay: "0ms" }}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-silver/70">
              Əl işi dəri emalatxanası
            </span>

            <h1
              className="mt-6 animate-fade-up font-display text-6xl leading-[1.05] text-cream sm:text-7xl lg:text-[5.5rem]"
              style={{ animationDelay: "120ms" }}
            >
              Hər tikiş,
              <br />
              <span className="italic text-goldLight">bir imzadır.</span>
            </h1>

            <p
              className="mt-8 max-w-md animate-fade-up font-body text-base leading-relaxed text-silver/80"
              style={{ animationDelay: "240ms" }}
            >
              JAVAGA — tam dəridən, əl ilə tikilən telefon qabları, çantalar
              və cib aksesuarları. Hər məhsul kiçik seriyada, sifarişə uyğun
              hazırlanır.
            </p>

            <div
              className="mt-12 flex flex-wrap animate-fade-up items-center gap-6"
              style={{ animationDelay: "360ms" }}
            >
              <Link
                href="/products"
                className="inline-flex items-center gap-3 bg-cream px-8 py-4 font-body text-sm tracking-wide text-navy transition-transform hover:scale-[1.03] hover:bg-goldLight"
              >
                Məhsullara bax
              </Link>
              <Link
                href="/#elaqe"
                className="group inline-flex items-center gap-2 font-body text-sm text-silver"
              >
                Əlaqə
                <span className="h-px w-6 bg-goldLight transition-all group-hover:w-10" />
              </Link>
            </div>

            
          </div>

          <div
            className="relative z-10 flex animate-fade-up justify-center lg:justify-end"
            style={{ animationDelay: "200ms" }}
          >
            <div className="relative animate-float">
              <div className="absolute -inset-6 animate-spin-slow rounded-full border border-goldLight/20" />
              <div className="absolute -inset-12 rounded-full border border-silver/10" />
              <div className="relative h-40 w-40 overflow-hidden rounded-full shadow-[0_0_60px_rgba(201,169,104,0.25)] sm:h-52 sm:w-52">
                <Image
                  src="/logo.png.jpeg"
                  alt="JAVAGA loqo"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 text-cream">
          <svg
            viewBox="0 0 1440 120"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="block h-20 w-full sm:h-28"
          >
            <path
              d="M0,70 C320,120 1120,10 1440,60 L1440,120 L0,120 Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>

      {/* Beliefs — açıq fildişi fon */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-ink/10 sm:grid-cols-3">
            {beliefs.map((b) => (
              <div
                key={b.title}
                className="bg-card p-8 transition-colors hover:bg-cream"
              >
                <span className="font-mono text-xs text-gold">{b.num}</span>
                <h3 className="mt-3 font-display text-xl text-ink">
                  {b.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-mutedBrown">
                  {b.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proses — eyni açıq fon, davam edir */}
      <section className="border-t border-ink/10 bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-mutedBrown">
                Emalatxana
              </span>
              <h2 className="mt-3 font-display text-3xl leading-snug text-ink">
                Hər məhsul əldən
                <br />
                keçir, tələsmədən.
              </h2>
              <p className="mt-6 max-w-sm font-body text-sm leading-relaxed text-mutedBrown">
                Maşın istehsalı sürətlidir, amma izsizdir. Bizdə hər addım əl
                ilə görülür — buna görə hər JAVAGA məhsulu bir az fərqli, bir
                az daha canlıdır.
              </p>
            </div>

            <div className="grid gap-px overflow-hidden rounded-2xl border border-ink/10 sm:grid-cols-2">
              {processSteps.map((s) => (
                <div key={s.step} className="bg-card p-7">
                  <span className="font-mono text-xs text-gold">
                    {s.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-mutedBrown">
                    {s.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product preview — eyni açıq fon */}
      <section className="border-t border-ink/10 bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-14 flex items-end justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-mutedBrown">
                Kolleksiya
              </span>
              <h2 className="mt-3 font-display text-3xl text-ink">
                Seçilmişlər
              </h2>
            </div>
            <Link
              href="/products"
              className="font-body text-sm text-ink underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-oxblood"
            >
              Hamısına bax →
            </Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}