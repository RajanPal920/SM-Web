import {
    Factory,
    Globe2,
    Package,
    Layers,
    Wrench,
    MapPin,
    CheckCircle2,
} from "lucide-react";

// Content is taken directly from the supplied SM Metal Impex company information.
// No establishment year, employee count, capacity, export figures or certifications
// have been invented.

const expertise = [
    {
        icon: Factory,
        title: "Authorised Manufacturer",
        description:
            "IBR pipes, IBR pipe fittings, flanges and forged fittings — manufactured in-house.",
    },
    {
        icon: Globe2,
        title: "Exporter & Importer",
        description:
            "Global trade in stainless steel, carbon steel, alloy steel and other metals.",
    },
    {
        icon: Package,
        title: "Stockist & Supplier",
        description:
            "Ready stock of pipes, tubes, rods, sheets, plates, wires, angles, coils and strips.",
    },
    {
        icon: Layers,
        title: "Trading, Stockholding & Processing",
        description:
            "The complete spectrum of metal trading, stockholding and processing under one roof.",
    },
];

const materials = [
    "Stainless Steel",
    "Carbon Steel",
    "Alloy Steel",
    "Nickel Alloy",
    "Copper",
    "Brass",
    "Monel",
    "Inconel",
    "Aluminium",
    "Hastelloy",
    "Lead",
];

const productForms = [
    "Pipes",
    "Tubes",
    "Rods",
    "Sheets",
    "Plates",
    "Wires",
    "Angles",
    "Coils",
    "Strips",
];

const fittings = [
    "Elbows",
    "Tees",
    "Reducers",
    "Stub Ends",
    "Flanges",
    "Unions",
    "Caps",
    "Nipples",
    "Couplings",
    "Elbowlets",
    "Sockolets",
    "Weldolets",
    "Nuts",
    "Bolts",
    "Studs",
    "Washers",
    "Valves",
    "Gaskets",
];

const grades = ["304", "304L", "310", "316", "316L", "410"];

export default function About() {
    return (
        <section id="about" className="w-full bg-brand-light py-16 sm:py-20 lg:py-24">
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

                {/* ================= PART 1 — ABOUT INTRODUCTION ================= */}
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                    {/* Left: text + chips */}
                    <div className="lg:col-span-7">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                            <span className="block h-[2px] w-7 bg-brand-red" />
                            About SM Metal Impex
                        </span>

                        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                            Your Trusted Partner in
                            <span className="text-brand-red"> Industrial Metal Solutions</span>
                        </h2>

                        <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-dark/70 sm:text-lg">
                            SM Metal Impex is an Authorised Manufacturer of IBR Pipes, IBR Pipe
                            Fittings, Socketweld Fittings, Buttweld Fittings, IBR Flanges, Forged
                            Fittings, Alloys Pipe, Duplex Pipe, Seamless Pipes, ERW Pipes, CS Pipe,
                            MS Pipe, SS Pipe, Alloy Fittings, Gaskets and more.
                        </p>

                        <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-dark/70 sm:text-lg">
                            We bring together under one roof the complete spectrum of trading,
                            stockholding and processing activities in stainless steel, carbon steel,
                            nickel alloy, alloy steel, copper, brass, monel, inconel, aluminium,
                            hastelloy and lead — in the shape of pipes, tubes, rods, sheets, plates,
                            wires, angles, coils, strips and the entire range of pipe fittings.
                        </p>

                        <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-dark/70 sm:text-lg">
                            Right product for the right requirement at the right price. Rather than
                            being merely a supplier, we take utmost effort in understanding the
                            client&apos;s requirements — resulting in close ties with major customers
                            within India and worldwide.
                        </p>

                        {/* Capability chips */}
                        <div className="mt-8 grid gap-3 sm:grid-cols-2">
                            {expertise.map((item) => (
                                <div
                                    key={item.title}
                                    className="flex items-start gap-3 rounded-lg border border-black/5 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                                >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-red/10 text-brand-red">
                                        <item.icon className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <h3 className="text-sm font-bold text-brand-dark">{item.title}</h3>
                                        <p className="mt-1 text-[13px] leading-snug text-brand-dark/60">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: image with red accent frame + floating card */}
                    <div className="relative lg:col-span-5">
                        <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-xl bg-brand-red/90 lg:block" />
                        <div className="relative overflow-hidden rounded-xl shadow-xl">
                            <img
                                src="/images/about/about-hero.jpg"
                                alt="SM Metal Impex — industrial metal manufacturing"
                                loading="lazy"
                                className="h-[340px] w-full object-cover sm:h-[420px] lg:h-[520px]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />

                            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-lg bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-red text-white">
                                    <MapPin className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-brand-red">
                                        Serving Clients
                                    </p>
                                    <p className="text-sm font-bold text-brand-dark">
                                        Within India &amp; Worldwide
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>



                {/* Closing quality note (from supplied R&D/quality text) */}
                <div className="mt-10 flex items-start gap-3 rounded-xl border-l-4 border-brand-red bg-white p-6 shadow-sm">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    <div>
                        <p className="font-display text-base font-bold leading-snug text-brand-dark sm:text-lg">
                            &ldquo;Innovation generates continual improvement.&rdquo;
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-brand-dark/65">
                            Quality is taken very seriously by the company, especially as we work in
                            tandem with customers&apos; quality requirements.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}