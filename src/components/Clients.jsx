// SM Metal Impex — Our Valued Clients (Left-to-Right Moving Marquee)
const allClients = [
    { name: "Indian Oil", logo: "/images/clients/indian_oil.svg" },
    { name: "Reliance", logo: "/images/clients/reliance.svg" },
    { name: "Tata Steel", logo: "/images/clients/tata_steel.svg" },
    { name: "Larsen & Toubro", logo: "/images/clients/larsen_toubro.png" },
    { name: "JSW Steel", logo: "/images/clients/jsw_steel.svg" },
    { name: "Jindal Steel", logo: "/images/clients/jindal_steel.svg" },
    { name: "Hindustan Petroleum", logo: "/images/clients/hindustan_petroleum.svg" },
    { name: "Haldia Petrochemicals", logo: "/images/clients/haldia_petrochemicals.svg" },
    { name: "Bhushan Power", logo: "/images/clients/bhushan_power.svg" },
    { name: "Adani", logo: "/images/clients/adani.svg" },
    { name: "Aditya Birla", logo: "/images/clients/aditya_birla.webp" },
    { name: "Godrej", logo: "/images/clients/godrej.svg" },
];

export default function Clients() {
    return (
        <section id="clients" className="w-full overflow-hidden bg-[#F5F5F5] py-16 sm:py-20">
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                <div className="mx-auto mb-10 max-w-2xl text-center lg:mb-12">
                    <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C41620]">
                        <span className="block h-[2px] w-7 bg-[#C41620]" />
                        Our Valued Clients
                        <span className="block h-[2px] w-7 bg-[#C41620]" />
                    </span>

                    <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#222222] sm:text-4xl lg:text-5xl">
                        Trusted by <span className="text-[#C41620]">Industry Leaders</span>
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-[#222222]/65 sm:text-lg">
                        Our satisfied prime clients — a relationship built on quality,
                        consistency and dependable service.
                    </p>
                </div>
            </div>

            {/* Left-to-Right Marquee Track */}
            <div className="relative w-full overflow-hidden py-2">
                <div className="animate-marquee-ltr gap-5">
                    {[...allClients, ...allClients].map((client, idx) => (
                        <div
                            key={`${client.name}-${idx}`}
                            className="flex h-24 w-48 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-[#C41620]/30 hover:shadow-md sm:h-28 sm:w-56"
                        >
                            <img
                                src={client.logo}
                                alt={`${client.name} logo`}
                                loading="lazy"
                                className="max-h-14 w-auto max-w-full object-contain sm:max-h-16"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
