import Link from "next/link";
import { Container } from "./ui";
import { Reveal } from "./Reveal";
import { accented } from "@/lib/richText";
import { paletteFor, type Product } from "@/lib/site";

/**
 * Product hero, coloured per product.
 *
 * Each product owns a colour family (see `productPalettes`), surfaced here as a
 * radial glow, a mono eyebrow, an accent rule and the CTA. That is the
 * reference posters' one-colour-per-piece idea applied to a light page — a blue
 * Amplifi, an orange DREX, a red Authentify, and so on.
 *
 * The palette is passed down as CSS custom properties so a single markup tree
 * restyles per product with no per-product classes. Server component, pure
 * CSS/SVG — no client branch, no hydration risk.
 */
export function ProductHero({ product }: { product: Product }) {
  const p = paletteFor(product.slug);

  return (
    <section
      className="relative isolate overflow-hidden border-b border-line bg-paper"
      style={
        {
          "--p-deep": p.deep,
          "--p-bright": p.bright,
          "--p-glow": p.glow,
          "--p-soft": p.soft,
        } as React.CSSProperties
      }
    >
      {/* Grid + colour glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 text-ink">
        <div
          className="glow-breathe absolute -right-[10%] top-[8%] h-[70vw] w-[70vw] max-h-[620px] max-w-[620px] rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(var(--p-glow),0.30) 0%, rgba(var(--p-glow),0.08) 40%, transparent 70%)",
          }}
        />
        <svg
          className="h-full w-full"
          viewBox="0 0 960 400"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="currentColor" strokeWidth="1" opacity="0.09">
            {Array.from({ length: 25 }).map((_, i) => (
              <line key={`v${i}`} x1={i * 40} y1={0} x2={i * 40} y2={400} />
            ))}
            {Array.from({ length: 11 }).map((_, i) => (
              <line key={`h${i}`} x1={0} y1={i * 40} x2={960} y2={i * 40} />
            ))}
          </g>
        </svg>
      </div>

      <Container className="relative">
        <div className="max-w-4xl py-20 md:py-28 lg:py-32">
          {/* Mono meta row, product colour. */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span
                className="text-eyebrow"
                style={{ color: "var(--p-deep)" }}
              >
                Platform
              </span>
              <span aria-hidden className="text-eyebrow text-muted">
                /
              </span>
              <span className="text-eyebrow text-muted">{product.kicker}</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl">
              {accented(product.headline)}
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-2xl text-lg text-muted md:text-xl">
              {product.summary}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              {/* CTA fills with the product's deep colour (AA with white text);
                  `.btn-product` reads --p-deep from the section above. */}
              <Link
                href="/contact-us/"
                className="btn-sweep btn-product inline-flex items-center justify-center border px-5 py-3.5 text-base transition-colors duration-300"
              >
                Book a demo
              </Link>
              <span className="text-eyebrow" style={{ color: "var(--p-deep)" }}>
                {product.features.length} capabilities
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
