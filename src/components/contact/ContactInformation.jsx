import {
    MapPin,
    Phone,
    PhoneCall,
    Mail,
    Globe,
    User,
    Factory,
    ArrowUpRight,
} from "lucide-react";

// All contact details are exactly as supplied by SM Metal Impex.
// No phone numbers, emails, addresses or designations have been invented.

const headOffice = {
    lines: [
        "Office No. 26, 2nd Floor, Plot No. 405,",
        "Krishna Bldg., Patthe Bapurao Marg,",
        "Opp. Silver Talkies, Khetwadi, Girgaon,",
        "Mumbai 400004 (INDIA)",
    ],
    directions:
        "https://www.google.com/maps/search/?api=1&query=Office+No.+26,+2nd+Floor,+Plot+No.+405,+Krishna+Bldg,+Patthe+Bapurao+Marg,+Opp.+Silver+Talkies,+Khetwadi,+Girgaon,+Mumbai+400004+INDIA",
};

const factory = {
    lines: [
        "Plot No. 1507, Steel Yard Road,",
        "No. 7, Kalamboli, Raigad,",
        "Maharashtra - 410218. (INDIA)",
    ],
    directions:
        "https://www.google.com/maps/search/?api=1&query=SM+Metal+Impex,+Plot+No.+1507,+Steel+Yard+Road,+No.+7,+Kalamboli,+Raigad,+Maharashtra+410218",
};

const contactPersons = [
    {
        role: "Director",
        name: "Mr. C.B. Bishnoi",
        phone: "+91 8080801271",
        tel: "+918080801271",
    },
    {
        role: "Contact Person",
        name: "Mr. Vishnu",
        phone: "+91 9638761754",
        tel: "+919638761754",
    },
    {
        role: "Contact Person",
        name: "Parvani",
        phone: "80005 63923",
        tel: "+918000563923",
    },
    {
        role: "Additional Contact",
        name: "",
        phone: "+91 89287 38691",
        tel: "+918928738691",
    },
];

const telephones = [
    { number: "+91-22-6636 2756", tel: "+912266362756" },
    { number: "+91-22-40105754", tel: "+912240105754" },
];

const emails = [
    "smmetalimpex@gmail.com",
    "info@smmetalimpex.in",
    "sales@smmetalimpex.in",
];

const website = {
    label: "www.smmetalimpex.in",
    url: "https://www.smmetalimpex.in/",
};

export default function ContactInformation() {
    return (
        <section id="contact-info" className="w-full bg-brand-light py-16 sm:py-20 lg:py-24">
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

                {/* Header */}
                <div className="mb-12 max-w-2xl lg:mb-14">
                    <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                        <span className="block h-[2px] w-7 bg-brand-red" />
                        Contact Information
                    </span>
                    <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                        Get in Touch with <span className="text-brand-red">SM Metal Impex</span>
                    </h2>
                </div>

                {/* ================= MAIN GRID — asymmetric 7/5 ================= */}
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">

                    {/* ---------- LEFT: HEAD OFFICE + OFFICE CONTACT CARD STACK ---------- */}
                    <div className="flex h-full flex-col gap-6 lg:col-span-7">
                        {/* Card 1: Full-Width Head Office */}
                        <div className="relative overflow-hidden rounded-2xl bg-[#222222] p-6 shadow-lg sm:p-8">
                            <span className="absolute right-0 top-0 h-32 w-32 translate-x-10 -translate-y-10 rounded-full bg-[#C41620]/25" />
                            <span className="absolute left-0 top-0 h-full w-1 bg-[#C41620]" />

                            <div className="relative flex flex-col justify-between gap-6">
                                <div className="flex items-center gap-3.5">
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C41620] text-white shadow-lg shadow-[#C41620]/25">
                                        <MapPin className="h-6 w-6" />
                                    </span>
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C41620]">
                                            Head Office
                                        </p>
                                        <h3 className="mt-0.5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                                            Mumbai, India
                                        </h3>
                                    </div>
                                </div>

                                <div className="rounded-xl border border-white/10 bg-[#2B2B2B] p-5 sm:p-6">
                                    <address className="w-full not-italic text-lg font-medium leading-[1.75] text-white/90 sm:text-xl">
                                        {headOffice.lines.join(" ")}
                                    </address>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                                    <span className="text-xs font-bold uppercase tracking-wider text-white/55">
                                        Corporate &amp; Sales Headquarters
                                    </span>
                                    <a
                                        href={headOffice.directions}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-2 rounded-lg bg-[#C41620] px-6 py-3 text-sm font-bold text-white no-underline shadow-lg shadow-[#C41620]/20 transition-all duration-300 hover:bg-[#a5121a] active:scale-[0.97]"
                                    >
                                        Get Directions
                                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Full-Width Sales & Business Hours (Brand Red) */}
                        <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[22px] border border-[#C41620] bg-[#C41620] p-6 text-white shadow-xl sm:p-7">
                            <span className="absolute left-0 top-0 h-[3px] w-full bg-[#222222]" />

                            <div className="grid flex-1 gap-5 sm:grid-cols-2">
                                {/* Sales & Export Desk */}
                                <div className="flex h-full items-center gap-4 rounded-xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#C41620] shadow-md">
                                        <Mail className="h-6 w-6" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">
                                            Sales &amp; Export Desk
                                        </p>
                                        <a
                                            href="mailto:sales@smmetalimpex.in"
                                            className="mt-1 block truncate text-lg font-extrabold text-white no-underline transition-opacity hover:opacity-85 sm:text-xl"
                                        >
                                            sales@smmetalimpex.in
                                        </a>
                                        <p className="mt-1 text-xs font-medium text-white/80">
                                            Direct Quotation &amp; Export Support
                                        </p>
                                    </div>
                                </div>

                                {/* Business Hours */}
                                <div className="flex h-full flex-col justify-center rounded-xl border border-white/20 bg-[#222222]/25 p-6 backdrop-blur-sm">
                                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/85">
                                        Business Hours
                                    </p>
                                    <p className="mt-1.5 text-lg font-extrabold text-white sm:text-xl">
                                        Mon – Sat · 9:30 AM – 6:30 PM IST
                                    </p>
                                    <p className="mt-1 text-xs font-medium text-white/80">
                                        Sunday: Closed
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ---------- RIGHT: CONTACT PERSONS + TELEPHONE ---------- */}
                    <div className="flex flex-col gap-6 lg:col-span-5">

                        {/* Contact Persons */}
                        <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                    <User className="h-5 w-5" />
                                </span>
                                <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-dark sm:text-2xl">
                                    Contact Persons
                                </h3>
                            </div>

                            <ul className="mt-5 space-y-3">
                                {contactPersons.map((p) => (
                                    <li
                                        key={p.tel}
                                        className="flex items-center justify-between gap-3 rounded-lg bg-brand-light px-4 py-3"
                                    >
                                        <div>
                                            <p className="text-sm font-bold text-brand-dark">
                                                {p.name || p.role}
                                            </p>
                                            {p.name && (
                                                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-dark/50">
                                                    {p.role}
                                                </p>
                                            )}
                                        </div>
                                        <a
                                            href={`tel:${p.tel}`}
                                            className="shrink-0 text-sm font-bold text-brand-red no-underline transition-colors hover:text-[#a5121a]"
                                        >
                                            {p.phone}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Telephone */}
                        <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                    <PhoneCall className="h-5 w-5" />
                                </span>
                                <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-dark sm:text-2xl">
                                    Telephone
                                </h3>
                            </div>

                            <ul className="mt-5 space-y-2">
                                {telephones.map((t) => (
                                    <li key={t.tel}>
                                        <a
                                            href={`tel:${t.tel}`}
                                            className="flex items-center gap-2.5 rounded-lg bg-brand-light px-4 py-3 text-base font-bold text-brand-dark no-underline transition-colors hover:bg-brand-red/10 hover:text-brand-red"
                                        >
                                            <Phone className="h-4 w-4 shrink-0 text-brand-red" />
                                            {t.number}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ================= FACTORY + EMAIL/WEBSITE ROW ================= */}
                <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-7">

                    {/* ---------- LEFT: FACTORY ADDRESS ---------- */}
                    <div className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
                        <div>
                            <div className="flex items-center gap-3.5">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-red text-white shadow-md shadow-brand-red/20">
                                    <Factory className="h-6 w-6" />
                                </span>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-red">
                                        Factory Address
                                    </p>
                                    <h3 className="mt-0.5 font-display text-2xl font-extrabold tracking-tight text-brand-dark sm:text-3xl">
                                        Kalamboli, Raigad
                                    </h3>
                                </div>
                            </div>

                            <div className="mt-6 rounded-xl border border-black/5 bg-brand-light/70 p-5 sm:p-6">
                                <address className="w-full not-italic text-lg font-medium leading-[1.75] text-brand-dark/85 sm:text-xl">
                                    <strong className="block text-xl font-extrabold text-brand-dark sm:text-2xl">
                                        SM Metal Impex
                                    </strong>
                                    <span className="mt-1.5 block">
                                        {factory.lines.join(" ")}
                                    </span>
                                </address>
                            </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/5 pt-5">
                            <span className="text-xs font-bold uppercase tracking-wider text-brand-dark/55">
                                Manufacturing &amp; Dispatch Unit
                            </span>
                            <a
                                href={factory.directions}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2 rounded-lg bg-brand-red px-6 py-3 text-sm font-bold text-white no-underline shadow-md shadow-brand-red/20 transition-all duration-300 hover:bg-[#a5121a] active:scale-[0.97]"
                            >
                                Get Directions
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                        </div>
                    </div>

                    {/* ---------- RIGHT: EMAIL + WEBSITE ---------- */}
                    <div className="flex flex-col gap-6 lg:col-span-5">

                        {/* Email */}
                        <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8">
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                    <Mail className="h-5 w-5" />
                                </span>
                                <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-dark sm:text-2xl">
                                    Email
                                </h3>
                            </div>

                            <ul className="mt-5 space-y-2">
                                {emails.map((e) => (
                                    <li key={e}>
                                        <a
                                            href={`mailto:${e}`}
                                            className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-brand-dark no-underline transition-colors hover:text-brand-red"
                                        >
                                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                                            {e}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Website */}
                        <div className="rounded-2xl border border-black/5 bg-brand-dark p-6 shadow-sm sm:p-8">
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                    <Globe className="h-5 w-5" />
                                </span>
                                <h3 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                                    Website
                                </h3>
                            </div>

                            <a
                                href={website.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group mt-5 inline-flex items-center gap-2 text-base font-bold text-white no-underline transition-colors hover:text-white"
                            >
                                {website.label}
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}