import {
    MapPin,
    Phone,
    Mail,
    ArrowUpRight,
    User,
    PhoneCall,
} from "lucide-react";

const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Materials", href: "#materials" },
    { label: "Certificates", href: "#certificates" },
    { label: "Contact Us", href: "#contact" },
];

const productCategories = [
    "Rod & Bar",
    "Buttweld Fittings",
    "Pipes",
    "Wire",
    "Sheet & Plate",
    "Flanges",
];

const phoneContacts = [
    {
        role: "Director",
        name: "Mr. C.B. Bishnoi",
        phone: "+91 8080801271",
        tel: "+918080801271",
    },
    {
        role: "Contact",
        name: "Mr. Vishnu",
        phone: "+91 96387 61754",
        tel: "+919638761754",
    },
    {
        role: "Additional Contact",
        name: "",
        phone: "+91 89287 38691",
        tel: "+918928738691",
    },
];

const officeLines = [
    { number: "+91-22-6636 2756", tel: "+912266362756" },
    { number: "+91-22-40105754", tel: "+912240105754" },
];

const emails = [
    "smmetalimpex@gmail.com",
    "info@smmetalimpex.in",
    "sales@smmetalimpex.in",
];

export default function Footer() {
    return (
        <footer className="w-full bg-white text-brand-dark border-t border-black/10">
            {/* ================= TOP BAND ================= */}
            <div className="border-b border-black/10">
                <div className="mx-auto w-full max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
                    <div className="grid items-center gap-8 lg:grid-cols-12">

                        {/* Logo + intro */}
                        <div className="lg:col-span-7">
                            <a href="#home" aria-label="SM Metal Impex Home" className="inline-block">
                                <img
                                    src="/images/logo.jpg"
                                    alt="SM Metal Impex"
                                    className="h-20 w-auto max-w-[420px] object-contain sm:h-24 sm:max-w-[520px]"
                                />
                            </a>

                            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-brand-dark/75 sm:text-base">
                                SM Metal Impex is an Authorised Manufacturer and exporter of IBR pipes,
                                pipe fittings, flanges and a wide range of stainless steel, carbon steel
                                and alloy products for industrial applications worldwide.
                            </p>
                        </div>

                        {/* Director highlight */}
                        <div className="lg:col-span-5 lg:pl-8">
                            <div className="flex items-start gap-4">
                                <span className="mt-1 block h-16 w-[3px] shrink-0 bg-brand-red" />
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-dark/50">
                                        Director
                                    </p>
                                    <p className="mt-1 font-display text-xl font-extrabold text-brand-dark sm:text-2xl">
                                        Mr. C.B. Bishnoi
                                    </p>
                                    <a
                                        href="tel:+918080801271"
                                        className="mt-2 inline-flex items-center gap-2 text-base font-bold text-brand-red no-underline transition-colors hover:text-[#a5121a]"
                                    >
                                        <PhoneCall className="h-4 w-4" />
                                        +91 8080801271
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ================= MIDDLE BAND ================= */}
            <div className="mx-auto w-full max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">

                    {/* Quick Links */}
                    <div className="lg:col-span-2">
                        <h3 className="border-l-4 border-brand-red pl-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">
                            Quick Links
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="inline-block text-sm font-semibold text-brand-dark/75 no-underline transition-colors hover:text-brand-red"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Product Categories */}
                    <div className="lg:col-span-2">
                        <h3 className="border-l-4 border-brand-red pl-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">
                            Products
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                            {productCategories.map((cat) => (
                                <li key={cat}>
                                    <a
                                        href="#products"
                                        className="inline-block text-sm font-semibold text-brand-dark/75 no-underline transition-colors hover:text-brand-red"
                                    >
                                        {cat}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div className="lg:col-span-8">
                        <h3 className="border-l-4 border-brand-red pl-3 text-xs font-bold uppercase tracking-[0.16em] text-brand-dark">
                            Contact Information
                        </h3>

                        {/* 4 equal columns: Contact Persons | Telephone | Email | Factory Address */}
                        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                            {/* Contact Persons */}
                            <div>
                                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-dark/60">
                                    <User className="h-3.5 w-3.5 text-brand-red" />
                                    Contact Persons
                                </p>
                                <ul className="mt-2 space-y-2">
                                    {phoneContacts.map((c) => (
                                        <li key={c.tel}>
                                            <p className="text-sm font-bold text-brand-dark">
                                                {c.name || c.role}
                                            </p>
                                            <a
                                                href={`tel:${c.tel}`}
                                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-red no-underline transition-colors hover:text-[#a5121a]"
                                            >
                                                <Phone className="h-3.5 w-3.5" />
                                                {c.phone}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Telephone */}
                            <div>
                                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-dark/60">
                                    <PhoneCall className="h-3.5 w-3.5 text-brand-red" />
                                    Telephone
                                </p>
                                <ul className="mt-2 space-y-2">
                                    {officeLines.map((t) => (
                                        <li key={t.tel}>
                                            <a
                                                href={`tel:${t.tel}`}
                                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark/80 no-underline transition-colors hover:text-brand-red"
                                            >
                                                <Phone className="h-3.5 w-3.5 text-brand-red" />
                                                {t.number}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Email */}
                            <div>
                                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-dark/60">
                                    <Mail className="h-3.5 w-3.5 text-brand-red" />
                                    Email
                                </p>
                                <ul className="mt-2 space-y-2">
                                    {emails.map((e) => (
                                        <li key={e}>
                                            <a
                                                href={`mailto:${e}`}
                                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark/80 no-underline transition-colors hover:text-brand-red"
                                            >
                                                <Mail className="h-3.5 w-3.5 text-brand-red" />
                                                {e}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Factory Address */}
                            <div>
                                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-dark/60">
                                    <MapPin className="h-3.5 w-3.5 text-brand-red" />
                                    Factory Address
                                </p>
                                <address className="mt-2 not-italic text-sm leading-relaxed text-brand-dark/75">
                                    <strong className="font-bold text-brand-dark">SM Metal Impex</strong>
                                    <br />
                                    Plot No. 1507, Steel Yard Road,
                                    <br />
                                    No. 7, Kalamboli, Raigad,
                                    <br />
                                    Maharashtra - 410218, India.
                                </address>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            {/* ================= COPYRIGHT BAR ================= */}
            <div className="border-t border-black/10 bg-brand-light">
                <div className="mx-auto flex w-full max-w-[1500px] flex-col items-center justify-between gap-2 px-5 py-4 text-center sm:flex-row sm:px-8 sm:text-left lg:px-10">
                    <p className="text-sm font-bold text-brand-dark">
                        © 2026 SM Metal Impex. All Rights Reserved.
                    </p>

                    <p className="text-sm font-bold text-brand-dark/80">
                        SEO &amp; Design by{" "}
                        <a
                            href="https://sunmargindia.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-brand-red no-underline transition-colors hover:text-[#a5121a]"
                        >
                            Sunmarg India
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}