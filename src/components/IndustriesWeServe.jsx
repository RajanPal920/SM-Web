// SM Metal Impex — Industries We Serve
// The 10 industries and image paths below are exactly as supplied.
// No industries added, renamed or replaced.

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

// Staggered entrance delays (ms) — applied via Tailwind arbitrary values,
// no inline styles.
const delays = [
    "[animation-delay:0ms]",
    "[animation-delay:90ms]",
    "[animation-delay:180ms]",
    "[animation-delay:270ms]",
    "[animation-delay:360ms]",
    "[animation-delay:450ms]",
    "[animation-delay:540ms]",
    "[animation-delay:630ms]",
    "[animation-delay:720ms]",
    "[animation-delay:810ms]",
];

function IndustryCard({ industry, delayClass, featured = false, className = "" }) {
    return (
        <article
            className={`group relative overflow-hidden rounded-2xl border border-black/5 bg-brand-dark shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl animate-industryFade motion-reduce:animate-none ${delayClass} ${className}`}
        >
            {/* Image */}
            <img
                src={industry.image}
                alt={industry.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            {/* Gradient: lighter at top so the photo stays visible, darker at bottom for text */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-brand-dark/25 to-transparent" />

            {/* Number badge */}
            <span
                className={`absolute right-4 top-4 flex items-center justify-center rounded-md bg-brand-dark/85 font-display font-extrabold text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-brand-red ${featured ? "h-12 w-12 text-lg" : "h-9 w-9 text-sm"
                    }`}
            >
                {industry.number}
            </span>

            {/* Content */}
            <div
                className={`absolute inset-x-0 bottom-0 p-5 sm:p-6 ${featured ? "sm:p-8" : ""
                    }`}
            >
                {/* Red accent bar grows on hover */}
                <span
                    className={`block h-[3px] bg-brand-red transition-all duration-300 group-hover:w-14 ${featured ? "mb-3 w-10" : "mb-2.5 w-7"
                        }`}
                />
                <h3
                    className={`font-display font-extrabold leading-tight tracking-tight text-white transition-transform duration-300 group-hover:-translate-y-0.5 ${featured ? "text-2xl sm:text-3xl lg:text-4xl" : "text-base sm:text-lg"
                        }`}
                >
                    {industry.name}
                </h3>
            </div>
        </article>
    );
}

export default function IndustriesWeServe() {
    return (
        <section
            id="industries"
            className="w-full bg-white py-16 sm:py-20 lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

                {/* ================= HEADER ================= */}
                <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                            <span className="block h-[2px] w-7 bg-brand-red" />
                            Industries We Serve
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                            Industries We <span className="text-brand-red">Serve</span>
                        </h2>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-dark/65 sm:text-lg">
                            SM Metal Impex supplies metal products and pipe fittings across a wide
                            range of industrial sectors — from refineries and chemical plants to
                            power, cement and more.
                        </p>
                    </div>

                    {/* Factual sector count (exactly 10 industries listed) */}
                    <div className="flex items-center gap-4 self-start lg:self-end">
                        <span className="block h-12 w-[3px] bg-brand-red" />
                        <div>
                            <p className="font-display text-4xl font-extrabold leading-none text-brand-dark lg:text-5xl">
                                10
                            </p>
                            <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-dark/60">
                                Industrial Sectors
                            </p>
                        </div>
                    </div>
                </div>

                {/* ================= BENTO GRID ================= */}
                {/* Mobile: 1 col · Tablet: 2 cols · Desktop: 12-col bento */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12 lg:grid-rows-3">

                    {/* Featured: 01 Oil Refineries — tall, large */}
                    <IndustryCard
                        industry={industries[0]}
                        delayClass={delays[0]}
                        featured
                        className="h-72 sm:h-80 lg:col-span-6 lg:row-span-3 lg:h-auto lg:min-h-[520px]"
                    />

                    {/* Right stack: 02–04 */}
                    <IndustryCard
                        industry={industries[1]}
                        delayClass={delays[1]}
                        className="h-56 lg:col-span-6 lg:h-auto"
                    />
                    <IndustryCard
                        industry={industries[2]}
                        delayClass={delays[2]}
                        className="h-56 lg:col-span-6 lg:h-auto"
                    />
                    <IndustryCard
                        industry={industries[3]}
                        delayClass={delays[3]}
                        className="h-56 lg:col-span-6 lg:h-auto"
                    />

                    {/* Bottom row: 05–10 (6 cards, 4 cols each on desktop) */}
                    <IndustryCard
                        industry={industries[4]}
                        delayClass={delays[4]}
                        className="h-48 lg:col-span-4 lg:h-56"
                    />
                    <IndustryCard
                        industry={industries[5]}
                        delayClass={delays[5]}
                        className="h-48 lg:col-span-4 lg:h-56"
                    />
                    <IndustryCard
                        industry={industries[6]}
                        delayClass={delays[6]}
                        className="h-48 lg:col-span-4 lg:h-56"
                    />
                    <IndustryCard
                        industry={industries[7]}
                        delayClass={delays[7]}
                        className="h-48 lg:col-span-4 lg:h-56"
                    />
                    <IndustryCard
                        industry={industries[8]}
                        delayClass={delays[8]}
                        className="h-48 lg:col-span-4 lg:h-56"
                    />
                    <IndustryCard
                        industry={industries[9]}
                        delayClass={delays[9]}
                        className="h-48 lg:col-span-4 lg:h-56"
                    />

                </div>
            </div>
        </section>
    );
}