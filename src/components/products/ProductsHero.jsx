import { ArrowRight, ArrowDown, Layers, ShieldCheck } from "lucide-react";

// Content is taken from the supplied SM Metal Impex product information.
// No specifications, grades or claims have been invented.

const highlights = [
    { icon: Layers, label: "Pipes · Tubes · Sheets · Plates" },
    { icon: ShieldCheck, label: "I.S · AGMA · DIN Standards" },
];

export default function ProductsHero() {
    return (
        <section
            id="products-hero"
            className="relative w-full overflow-hidden bg-brand-red"
        >
            {/* Soft radial highlights */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-40 right-1/4 h-[520px] w-[520px] rounded-full bg-black/10 blur-3xl"
            />

            {/* Diagonal lines pattern */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(45deg, #ffffff 0 1px, transparent 1px 22px)",
                }}
            />

            <div className="relative mx-auto w-full max-w-[1500px] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">

                    {/* ================= LEFT — TEXT ================= */}
                    <div className="order-2 lg:order-1 lg:col-span-5">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/90 animate-industryFade motion-reduce:animate-none">
                            <span className="block h-[2px] w-7 bg-white" />
                            Our Products
                        </span>

                        <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl animate-industryFade motion-reduce:animate-none [animation-delay:80ms]">
                            <span className="text-black"> Engineered    </span>  Metal
                            <span className="block text-white/80">Solutions for <span className="text-black">Industry</span></span>
                        </h1>

                        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg animate-industryFade motion-reduce:animate-none [animation-delay:160ms]">
                            SM Metal Impex manufactures and supplies pipes, tubes, sheets,
                            plates, rods, bars, wire, valves, flanges and fittings — in
                            stainless steel, carbon steel, alloy steel and other industrial
                            metals.
                        </p>

                        {/* CTA */}
                        <div className="mt-8 animate-industryFade motion-reduce:animate-none [animation-delay:240ms]">
                            <a
                                href="#product-listing"
                                className="group inline-flex items-center gap-2 rounded-md bg-white px-7 py-3.5 text-base font-bold text-brand-red no-underline shadow-lg shadow-black/15 transition-all duration-300 hover:bg-brand-light hover:shadow-black/25 active:scale-[0.97]"
                            >
                                Explore Our Products
                                <ArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
                            </a>
                        </div>

                        {/* Highlight chips */}
                        <div className="mt-6 flex flex-wrap gap-3 animate-industryFade motion-reduce:animate-none [animation-delay:320ms]">
                            {highlights.map((h) => (
                                <div
                                    key={h.label}
                                    className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-sm"
                                >
                                    <h.icon className="h-4 w-4 text-white" />
                                    <span className="text-sm font-bold text-white">{h.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ================= RIGHT — IMAGE ================= */}
                    <div className="relative order-1 lg:order-2 lg:col-span-7 animate-industryFade motion-reduce:animate-none [animation-delay:200ms]">
                        {/* Dark offset frame */}
                        <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl bg-brand-dark/50 lg:block" />

                        {/* Image */}
                        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                            <img
                                src="/images/products/products-hero.jpg"
                                alt="SM Metal Impex — stainless steel pipes, sheets, wire coils, flanges and fittings"
                                loading="eager"
                                className="h-[300px] w-full object-cover sm:h-[400px] lg:h-[500px]"
                            />
                            {/* Subtle gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent" />

                            {/* Floating badge */}
                            <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                    <ArrowRight className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
                                        Complete Range
                                    </p>
                                    <p className="text-sm font-bold text-brand-dark">
                                        Pipes · Sheets · Fittings
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}