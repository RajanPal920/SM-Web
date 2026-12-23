import { ArrowRight, ArrowUpRight, Layers, ShieldCheck, ArrowDown } from "lucide-react";

// Content is factual — based on supplied SM Metal Impex information.
// No sizes, grades or specifications have been invented.

const highlights = [
    { icon: Layers, label: "Pipes · Tubes · Rods · Sheets" },
    { icon: ShieldCheck, label: "Stainless · Carbon · Alloy · Nickel · Copper" },
];

export default function MaterialsHero() {
    return (
        <section
            id="materials-hero"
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

            {/* Increased padding for taller hero */}
            <div className="relative mx-auto w-full max-w-[1500px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">

                    {/* ================= LEFT — IMAGE ================= */}
                    <div className="relative order-2 lg:order-1 lg:col-span-5 animate-industryFade motion-reduce:animate-none">
                        {/* Dark offset frame */}
                        <div className="absolute -bottom-5 -left-5 hidden h-full w-full rounded-2xl bg-brand-dark/50 lg:block" />

                        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                            <img
                                src="/images/materials/materials-hero.jpg"
                                alt="SM Metal Impex — industrial metals and materials"
                                loading="eager"
                                onError={(e) => {
                                    e.currentTarget.src = "/images/products/products-hero.jpg";
                                }}
                                className="h-[340px] w-full object-cover sm:h-[440px] lg:h-[500px]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent" />

                            {/* Floating badge */}
                            <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                    <ArrowUpRight className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
                                        Material Range
                                    </p>
                                    <p className="text-sm font-bold text-brand-dark">
                                        Five Core Materials
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ================= RIGHT — TEXT ================= */}
                    <div className="order-1 lg:order-2 lg:col-span-7">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/90 animate-industryFade motion-reduce:animate-none">
                            <span className="block h-[2px] w-7 bg-white" />
                            Material Expertise
                        </span>

                        <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl animate-industryFade motion-reduce:animate-none [animation-delay:100ms]">
                            <span className="text-black">Explore</span> Our
                            <span className="block text-white/80">
                                Material <span className="text-black">Range</span>
                            </span>
                        </h1>

                        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg animate-industryFade motion-reduce:animate-none [animation-delay:200ms]">
                            SM Metal Impex supplies stainless steel, carbon steel, alloy
                            steel, nickel alloy and copper alloy products — in pipes, tubes,
                            rods, sheets, plates, wires, angles, coils and strips.
                        </p>

                        {/* CTA buttons */}
                        <div className="mt-6 flex flex-wrap items-center gap-4 animate-industryFade motion-reduce:animate-none [animation-delay:300ms]">
                            <a
                                href="#materials-grid"
                                className="group inline-flex items-center gap-2 rounded-md bg-white px-7 py-3.5 text-base font-bold text-brand-red no-underline shadow-lg shadow-black/15 transition-all duration-300 hover:bg-brand-light hover:shadow-black/25 active:scale-[0.97]"
                            >
                                Explore Materials
                                <ArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
                            </a>

                            <a
                                href="#contact"
                                className="group inline-flex items-center gap-2 rounded-md border-2 border-white/70 bg-transparent px-7 py-3.5 text-base font-bold text-white no-underline transition-all duration-300 hover:bg-white hover:text-brand-red"
                            >
                                Talk to Us
                                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                        </div>

                        {/* Highlight chips */}
                        <div className="mt-6 flex flex-wrap gap-3 animate-industryFade motion-reduce:animate-none [animation-delay:400ms]">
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

                </div>
            </div>
        </section>
    );
}