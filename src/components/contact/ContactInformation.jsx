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

                    {/* ---------- LEFT: HEAD OFFICE ---------- */}
                    <div className="relative overflow-hidden rounded-2xl bg-brand-dark p-6 sm:p-10 lg:col-span-7">
                        <span className="absolute right-0 top-0 h-32 w-32 translate-x-10 -translate-y-10 rounded-full bg-brand-red/30" />
                        <span className="absolute left-0 top-0 h-full w-1 bg-brand-red" />

                        <div className="relative">
                            <div className="flex items-center gap-3">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                    <MapPin className="h-6 w-6" />
                                </span>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
                                        Head Office
                                    </p>
                                    <h3 className="mt-0.5 font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                                        Mumbai, India
                                    </h3>
                                </div>
                            </div>

                            <address className="mt-6 not-italic text-base leading-relaxed text-white/85 sm:text-lg">
                                {headOffice.lines.map((line) => (
                                    <span key={line} className="block">
                                        {line}
                                    </span>
                                ))}
                            </address>

                            <a
                                href={headOffice.directions}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group mt-6 inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-3 text-sm font-bold text-white no-underline transition-all duration-300 hover:bg-[#a5121a] active:scale-[0.97]"
                            >
                                Get Directions
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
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
                    <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
                        <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                <Factory className="h-5 w-5" />
                            </span>
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
                                    Factory Address
                                </p>
                                <h3 className="mt-0.5 font-display text-xl font-extrabold tracking-tight text-brand-dark sm:text-2xl">
                                    Kalamboli, Raigad
                                </h3>
                            </div>
                        </div>

                        <address className="mt-5 not-italic text-base leading-relaxed text-brand-dark/75 sm:text-lg">
                            <strong className="font-bold text-brand-dark">SM Metal Impex</strong>
                            <br />
                            {factory.lines.map((line) => (
                                <span key={line} className="block">
                                    {line}
                                </span>
                            ))}
                        </address>

                        <a
                            href={factory.directions}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group mt-6 inline-flex items-center gap-2 rounded-md border-2 border-brand-dark/15 px-6 py-3 text-sm font-bold text-brand-dark no-underline transition-all duration-300 hover:border-brand-red hover:bg-brand-red hover:text-white"
                        >
                            Get Directions
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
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
                                className="group mt-5 inline-flex items-center gap-2 text-base font-bold text-brand-red no-underline transition-colors hover:text-white"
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