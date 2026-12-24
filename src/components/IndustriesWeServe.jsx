import { ArrowUpRight } from "lucide-react";

// SM Metal Impex — Industries We Serve
const industries = [
    { number: "01", name: "Oil Refineries", image: "/images/about/industry-oil-refineries.jpg" },
    { number: "02", name: "Chemical Plants", image: "/images/about/industry-chemical.jpg" },
    { number: "03", name: "Fertilizer Plants", image: "/images/about/industry-fertilizer.jpg" },
    { number: "04", name: "Petrochemical Plants", image: "/images/about/industry-petrochemical.jpg" },
    { number: "05", name: "Sugar Mills", image: "/images/about/industry-sugar.jpg" },
    { number: "06", name: "Pharmaceutical Plants", image: "/images/about/industry-pharma.jpg" },
    { number: "07", name: "Textile Machineries", image: "/images/about/industry-textile.jpg" },
    { number: "08", name: "Industrial Machineries", image: "/images/about/industry-machinery.jpg" },
    { number: "09", name: "Power Industries", image: "/images/about/industry-power.jpg" },
    { number: "10", name: "Cement Industries", image: "/images/about/industry-cement.jpg" },
];

function IndustryCard({ industry }) {
    return (
        <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#C41620]/50 hover:shadow-2xl">
            {/* Clear, unobstructed image with shine sweep & zoom */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5]">
                <img
                    src={industry.image}
                    alt={industry.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Diagonal shine sweep on hover */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

                {/* Floating Number Badge */}
                <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#222222] font-display text-xs font-extrabold text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C41620]">
                    {industry.number}
                </span>
            </div>

            {/* Animated Content Panel */}
            <div className="relative flex flex-1 flex-col justify-between bg-white p-4 sm:p-5">
                {/* Expanding Red Accent Bar */}
                <span className="block h-[3px] w-8 rounded-full bg-[#C41620] transition-all duration-500 ease-out group-hover:w-full" />

                <h3 className="mt-3 font-display text-base font-extrabold leading-snug tracking-tight text-[#222222] transition-colors duration-300 group-hover:text-[#C41620] sm:text-lg">
                    {industry.name}
                </h3>

                <div className="mt-3 flex items-center justify-between border-t border-black/5 pt-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#222222]/50 transition-colors group-hover:text-[#222222]">
                        Industrial Sector
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F5F5F5] text-[#222222] transition-all duration-300 group-hover:bg-[#C41620] group-hover:text-white">
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                </div>
            </div>
        </article>
    );
}

export default function IndustriesWeServe() {
    return (
        <section id="industries" className="w-full bg-white py-16 sm:py-20 lg:py-24">
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-14">
                    <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C41620]">
                        <span className="block h-[2px] w-7 bg-[#C41620]" />
                        Sectors We Power
                        <span className="block h-[2px] w-7 bg-[#C41620]" />
                    </span>

                    <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#222222] sm:text-4xl lg:text-5xl">
                        Industries We <span className="text-[#C41620]">Serve</span>
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-[#222222]/65 sm:text-lg">
                        Trusted by core industrial sectors for high-precision pipes,
                        fittings, flanges and specialty alloy components.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {industries.map((industry) => (
                        <IndustryCard key={industry.number} industry={industry} />
                    ))}
                </div>
            </div>
        </section>
    );
}
