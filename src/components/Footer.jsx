import { Link } from "react-router-dom";
import {
    MapPin,
    Mail,
    ArrowUpRight,
    ChevronRight,
    User,
    PhoneCall,
} from "lucide-react";

const quickLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Products", to: "/products" },
    { label: "Materials", to: "/materials" },
    { label: "Certificates", to: "/certificates" },
    { label: "Contact Us", to: "/contact" },
];

const productCategories = [
    { label: "Rods & Bar", to: "/products/rods-bar" },
    { label: "Buttweld Fittings", to: "/products/buttweld-fittings/materials" },
    { label: "Pipes & Tubes", to: "/products/pipes-tubes/materials" },
    { label: "Sheets, Plates & Coil", to: "/products/sheets-plates-coil/materials" },
    { label: "Flanges", to: "/products/flanges/materials" },
    { label: "Forged Fittings", to: "/products/forged-fittings/materials" },
];

const phoneContacts = [
    { role: "Director", name: "Mr. C.B. Bishnoi", phone: "+91 8080801271", tel: "+918080801271" },
    { role: "Contact", name: "Mr. Vishnu", phone: "+91 96387 61754", tel: "+919638761754" },
    { role: "Additional Contact", name: "", phone: "+91 89287 38691", tel: "+918928738691" },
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
        <footer className="relative w-full overflow-hidden border-t-4 border-[#222222] bg-gradient-to-br from-[#C41620] via-[#b5141d] to-[#8f0e15] text-white">
            {/* Subtle industrial diagonal texture & radial glow */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-black/15 blur-3xl"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(45deg, #ffffff 0 1px, transparent 1px 22px)",
                }}
            />

            {/* MAIN 4-COLUMN GRID */}
            <div className="relative mx-auto w-full max-w-[1500px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-7">
                    {/* Column 1 – Company Information */}
                    <div className="lg:col-span-4">
                        <Link
                            to="/"
                            aria-label="SM Metal Impex Home"
                            className="inline-block rounded-xl bg-white p-2.5 shadow-lg shadow-black/15 transition-transform duration-300 hover:scale-[1.02]"
                        >
                            <img
                                src="/images/logo.jpg"
                                alt="SM Metal Impex"
                                className="h-16 w-auto max-w-[280px] object-contain sm:h-20 sm:max-w-[320px]"
                            />
                        </Link>

                        <p className="mt-4 max-w-sm text-sm font-bold leading-relaxed text-white/95">
                            Manufacturer, supplier and exporter of industrial pipes, fittings,
                            flanges, valves, rods, sheets and fasteners in stainless steel and
                            specialty alloys.
                        </p>

                        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/15 bg-black/10 p-3 text-xs font-bold text-white/95 sm:text-sm">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                            <address className="not-italic leading-relaxed">
                                Plot No. 1507, Steel Yard Road, No. 7, Kalamboli, Raigad,
                                Maharashtra - 410218, India.
                            </address>
                        </div>
                    </div>

                    {/* Column 2 – Quick Links */}
                    <div className="lg:col-span-2">
                        <h3 className="flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wider text-white">
                            <span className="h-2 w-2 rounded-full bg-white" />
                            Quick Links
                        </h3>
                        <ul className="mt-3 space-y-2 border-t border-white/20 pt-3">
                            {quickLinks.map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className="group inline-flex items-center gap-1.5 text-sm font-bold text-white/90 no-underline transition-all duration-200 hover:translate-x-1 hover:text-white"
                                    >
                                        <ChevronRight className="h-3.5 w-3.5 text-white/60 transition-colors group-hover:text-white" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3 – Our Products */}
                    <div className="lg:col-span-3">
                        <h3 className="flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wider text-white">
                            <span className="h-2 w-2 rounded-full bg-white" />
                            Our Products
                        </h3>
                        <ul className="mt-3 space-y-2 border-t border-white/20 pt-3">
                            {productCategories.map((cat) => (
                                <li key={cat.to}>
                                    <Link
                                        to={cat.to}
                                        className="group inline-flex items-center gap-1.5 text-sm font-bold text-white/90 no-underline transition-all duration-200 hover:translate-x-1 hover:text-white"
                                    >
                                        <ChevronRight className="h-3.5 w-3.5 text-white/60 transition-colors group-hover:text-white" />
                                        {cat.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4 – Contact Information */}
                    <div className="lg:col-span-3">
                        <h3 className="flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wider text-white">
                            <span className="h-2 w-2 rounded-full bg-white" />
                            Contact Us
                        </h3>
                        <div className="mt-3 space-y-3 rounded-xl border border-white/15 bg-white/10 p-4 text-sm backdrop-blur-sm">
                            <div className="space-y-1.5">
                                {phoneContacts.map((c) => (
                                    <div key={c.tel} className="flex items-center gap-2">
                                        <User className="h-3.5 w-3.5 shrink-0 text-white" />
                                        <a
                                            href={`tel:${c.tel}`}
                                            className="font-bold text-white no-underline transition-opacity hover:opacity-80"
                                        >
                                            {c.name ? `${c.name}: ` : ""}
                                            {c.phone}
                                        </a>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-1 border-t border-white/15 pt-2.5">
                                {officeLines.map((t) => (
                                    <div key={t.tel} className="flex items-center gap-2">
                                        <PhoneCall className="h-3.5 w-3.5 shrink-0 text-white" />
                                        <a
                                            href={`tel:${t.tel}`}
                                            className="font-bold text-white no-underline transition-opacity hover:opacity-80"
                                        >
                                            {t.number}
                                        </a>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-1 border-t border-white/15 pt-2.5">
                                {emails.map((e) => (
                                    <div key={e} className="flex items-center gap-2">
                                        <Mail className="h-3.5 w-3.5 shrink-0 text-white" />
                                        <a
                                            href={`mailto:${e}`}
                                            className="truncate font-bold text-white no-underline transition-opacity hover:opacity-80"
                                        >
                                            {e}
                                        </a>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* COMPACT COPYRIGHT BAR */}
            <div className="relative border-t border-white/15 bg-[#222222]">
                <div className="mx-auto flex w-full max-w-[1500px] flex-col items-center justify-between gap-2 px-5 py-3.5 text-center sm:flex-row sm:px-8 sm:text-left lg:px-10">
                    <p className="text-xs font-bold text-white/95 sm:text-sm">
                        © 2026 SM Metal Impex. All Rights Reserved.
                    </p>
                    <p className="text-xs font-bold text-white/90 sm:text-sm">
                        SEO &amp; Design by{" "}
                        <a
                            href="https://sunmargindia.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-white no-underline hover:underline"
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
