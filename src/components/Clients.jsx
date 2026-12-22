// SM Metal Impex — Our Valued Clients
// Every logo below is an actual file from public/images/clients/.
// Filenames and extensions match the folder exactly — nothing invented.

const featuredClients = [
    { name: "Indian Oil", logo: "/images/clients/indian_oil.svg" },
    { name: "Reliance", logo: "/images/clients/reliance.svg" },
    { name: "Tata Steel", logo: "/images/clients/tata_steel.svg" },
];

const middleClients = [
    { name: "Larsen & Toubro", logo: "/images/clients/larsen_toubro.png" },
    { name: "JSW Steel", logo: "/images/clients/jsw_steel.svg" },
    { name: "Jindal Steel", logo: "/images/clients/jindal_steel.svg" },
    { name: "Hindustan Petroleum", logo: "/images/clients/hindustan_petroleum.svg" },
    { name: "Haldia Petrochemicals", logo: "/images/clients/haldia_petrochemicals.svg" },
    { name: "Bhushan Power", logo: "/images/clients/bhushan_power.svg" },
];

const supportingClients = [
    { name: "Adani", logo: "/images/clients/adani.svg" },
    { name: "Aditya Birla", logo: "/images/clients/aditya_birla.webp" },
    { name: "Godrej", logo: "/images/clients/godrej.svg" },
];

function LogoTile({ client, size }) {
    const sizeClasses = {
        featured: "h-28 sm:h-32",
        middle: "h-20 sm:h-24",
        supporting: "h-16 sm:h-20",
    };

    return (
        <div className="group flex items-center justify-center rounded-xl border border-black/5 bg-white px-5 py-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/20 hover:shadow-lg sm:px-8 sm:py-8">
            <img
                src={client.logo}
                alt={`${client.name} logo`}
                loading="lazy"
                className={`w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105 ${sizeClasses[size]}`}
            />
        </div>
    );
}

export default function Clients() {
    return (
        <section
            id="clients"
            className="w-full bg-brand-light py-16 sm:py-20 lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

                {/* ================= HEADER ================= */}
                <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
                    <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                        <span className="block h-[2px] w-7 bg-brand-red" />
                        Our Valued Clients
                        <span className="block h-[2px] w-7 bg-brand-red" />
                    </span>

                    <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                        Trusted by <span className="text-brand-red">Industry Leaders</span>
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-brand-dark/65 sm:text-lg">
                        There are our satisfied prime clients — a relationship built on quality,
                        consistency and dependable service.
                    </p>

                    <span className="mx-auto mt-6 block h-[3px] w-16 bg-brand-red" />
                </div>

                {/* ================= TIER 1 — FEATURED (3) ================= */}
                <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
                    {featuredClients.map((client) => (
                        <LogoTile key={client.name} client={client} size="featured" />
                    ))}
                </div>

                {/* ================= TIER 2 — MIDDLE (6) ================= */}
                <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
                    {middleClients.map((client) => (
                        <LogoTile key={client.name} client={client} size="middle" />
                    ))}
                </div>

                {/* ================= TIER 3 — SUPPORTING (3) ================= */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
                    {supportingClients.map((client) => (
                        <LogoTile key={client.name} client={client} size="supporting" />
                    ))}
                </div>

            </div>
        </section>
    );
}