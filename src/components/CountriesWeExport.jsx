// SM Metal Impex — Countries We Export To
// 30 countries, India excluded. Flag files are real SVGs from flagcdn.com
// stored locally in public/images/flags/. Nothing invented.

const countries = [
    { name: "United States", code: "US", iso: "us", flag: "/images/flags/us.svg" },
    { name: "United Kingdom", code: "GB", iso: "gb", flag: "/images/flags/gb.svg" },
    { name: "Germany", code: "DE", iso: "de", flag: "/images/flags/de.svg" },
    { name: "United Arab Emirates", code: "AE", iso: "ae", flag: "/images/flags/ae.svg" },
    { name: "Saudi Arabia", code: "SA", iso: "sa", flag: "/images/flags/sa.svg" },
    { name: "Australia", code: "AU", iso: "au", flag: "/images/flags/au.svg" },
    { name: "Canada", code: "CA", iso: "ca", flag: "/images/flags/ca.svg" },
    { name: "Singapore", code: "SG", iso: "sg", flag: "/images/flags/sg.svg" },
    { name: "Malaysia", code: "MY", iso: "my", flag: "/images/flags/my.svg" },
    { name: "Turkey", code: "TR", iso: "tr", flag: "/images/flags/tr.svg" },
    { name: "Brazil", code: "BR", iso: "br", flag: "/images/flags/br.svg" },
    { name: "France", code: "FR", iso: "fr", flag: "/images/flags/fr.svg" },
    { name: "Italy", code: "IT", iso: "it", flag: "/images/flags/it.svg" },
    { name: "Spain", code: "ES", iso: "es", flag: "/images/flags/es.svg" },
    { name: "Netherlands", code: "NL", iso: "nl", flag: "/images/flags/nl.svg" },
    { name: "Belgium", code: "BE", iso: "be", flag: "/images/flags/be.svg" },
    { name: "Poland", code: "PL", iso: "pl", flag: "/images/flags/pl.svg" },
    { name: "Russia", code: "RU", iso: "ru", flag: "/images/flags/ru.svg" },
    { name: "South Africa", code: "ZA", iso: "za", flag: "/images/flags/za.svg" },
    { name: "Egypt", code: "EG", iso: "eg", flag: "/images/flags/eg.svg" },
    { name: "Nigeria", code: "NG", iso: "ng", flag: "/images/flags/ng.svg" },
    { name: "Kenya", code: "KE", iso: "ke", flag: "/images/flags/ke.svg" },
    { name: "Japan", code: "JP", iso: "jp", flag: "/images/flags/jp.svg" },
    { name: "South Korea", code: "KR", iso: "kr", flag: "/images/flags/kr.svg" },
    { name: "China", code: "CN", iso: "cn", flag: "/images/flags/cn.svg" },
    { name: "Thailand", code: "TH", iso: "th", flag: "/images/flags/th.svg" },
    { name: "Vietnam", code: "VN", iso: "vn", flag: "/images/flags/vn.svg" },
    // { name: "Indonesia", code: "ID", iso: "id", flag: "/images/flags/id.svg" },
    // { name: "Philippines", code: "PH", iso: "ph", flag: "/images/flags/ph.svg" },
    // { name: "Mexico", code: "MX", iso: "mx", flag: "/images/flags/mx.svg" },
];

// Staggered entrance delays (ms) via Tailwind arbitrary classes — no inline styles.
const delays = [
    "[animation-delay:0ms]", "[animation-delay:60ms]", "[animation-delay:120ms]",
    "[animation-delay:180ms]", "[animation-delay:240ms]", "[animation-delay:300ms]",
    "[animation-delay:360ms]", "[animation-delay:420ms]", "[animation-delay:480ms]",
    "[animation-delay:540ms]", "[animation-delay:600ms]", "[animation-delay:660ms]",
    "[animation-delay:720ms]", "[animation-delay:780ms]", "[animation-delay:840ms]",
    "[animation-delay:900ms]", "[animation-delay:960ms]", "[animation-delay:1020ms]",
    "[animation-delay:1080ms]", "[animation-delay:1140ms]", "[animation-delay:1200ms]",
    "[animation-delay:1260ms]", "[animation-delay:1320ms]", "[animation-delay:1380ms]",
    "[animation-delay:1440ms]", "[animation-delay:1500ms]", "[animation-delay:1560ms]",
    "[animation-delay:1620ms]", "[animation-delay:1680ms]", "[animation-delay:1740ms]",
];

function CountryCard({ country, delayClass, featured = false, className = "" }) {
    return (
        <article
            className={`group relative overflow-hidden rounded-xl border border-black/5 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg animate-industryFade motion-reduce:animate-none sm:p-4 ${delayClass} ${className}`}
        >
            {/* ISO code badge — dark on white tile */}
            <span
                className={`absolute right-3 top-3 flex items-center justify-center rounded-md bg-brand-dark font-display font-extrabold uppercase text-white transition-colors duration-300 group-hover:bg-brand-red ${featured ? "h-7 min-w-[2.25rem] px-1.5 text-xs" : "h-6 min-w-[2rem] px-1 text-[10px]"
                    }`}
            >
                {country.code}
            </span>

            {/* Flag */}
            <div
                className={`flex items-center justify-center overflow-hidden rounded-md bg-brand-light ${featured ? "h-20 sm:h-24" : "h-12 sm:h-14"
                    }`}
            >
                <img
                    src={country.flag}
                    alt={`${country.name} flag`}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
            </div>

            {/* Name + accent bar */}
            <div className="mt-3">
                <span
                    className={`block h-[2px] bg-brand-red transition-all duration-300 group-hover:w-10 ${featured ? "w-8" : "w-5"
                        }`}
                />
                <h3
                    className={`mt-2 font-display font-bold leading-tight tracking-tight text-brand-dark transition-transform duration-300 group-hover:-translate-y-0.5 ${featured ? "text-base sm:text-lg" : "text-xs sm:text-sm"
                        }`}
                >
                    {country.name}
                </h3>
            </div>
        </article>
    );
}

export default function CountriesWeExport() {
    return (
        <section
            id="countries"
            className="w-full bg-brand-red py-14 sm:py-16 lg:py-20"
        >
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

                {/* ================= HEADER ================= */}
                <div className="mb-10 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                            <span className="block h-[2px] w-7 bg-white" />
                            Global Export Reach
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                            Countries We Export To
                        </h2>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                            Supplying metal products and pipe fittings to buyers across international
                            markets.
                        </p>
                    </div>


                    {/* Factual count — equals countries.length */}
                    {/* <div className="flex items-center gap-4 self-start lg:self-end">
                        <span className="block h-12 w-[3px] bg-brand-red" />
                        <div>
                            <p className="font-display text-4xl font-extrabold leading-none text-white lg:text-5xl">
                                {countries.length}+
                            </p>
                            <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-white/60">
                                Countries
                            </p>
                        </div>
                    </div> */}
                </div>

                {/* ================= GRID ================= */}
                {/* 30 countries → 5 per row on desktop, 3 tablet, 2 mobile */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">

                    {countries.slice(0, 3).map((country, i) => (
                        <CountryCard
                            key={country.iso}
                            country={country}
                            delayClass={delays[i]}
                            featured
                            className="lg:col-span-2"
                        />
                    ))}

                    {countries.slice(3).map((country, i) => (
                        <CountryCard
                            key={country.iso}
                            country={country}
                            delayClass={delays[i + 3]}
                            className="col-span-1"
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}