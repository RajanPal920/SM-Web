import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowRight, ChevronDown, FileText, ShieldCheck, Award } from "lucide-react";
import { products } from "../data/products";
import { allMaterials } from "../data/productNavigation";

const certificateItems = [
    {
        label: "View All Certificates",
        to: "/certificates",
        icon: Award,
        external: false,
    },
    {
        label: "ISO 9001:2015 Certificate (PDF)",
        to: "/certificate/9001-Certificate.pdf",
        icon: ShieldCheck,
        external: true,
    },
    {
        label: "Udyam Registration (PDF)",
        to: "/certificate/Udyam-Certificate.pdf",
        icon: FileText,
        external: true,
    },
];

const navLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Products", to: "/products", dropdownKey: "products" },
    { label: "Materials", to: "/materials", dropdownKey: "materials" },
    { label: "Certificates", to: "/certificates", dropdownKey: "certificates" },
    { label: "Contact Us", to: "/contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [desktopDropdown, setDesktopDropdown] = useState(null);
    const [mobileAccordion, setMobileAccordion] = useState(null);

    const closeMenu = () => {
        setOpen(false);
        setMobileAccordion(null);
    };

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/95 backdrop-blur-md">
                <nav className="mx-auto flex h-30 w-full max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
                    {/* Logo + vertical divider */}
                    <div className="flex items-center gap-5">
                        <Link
                            to="/"
                            onClick={closeMenu}
                            className="flex shrink-0 items-center"
                            aria-label="SM Metal Impex Home"
                        >
                            <img
                                src="/images/logo.jpg"
                                alt="SM Metal Impex"
                                className="h-20 w-auto max-w-[320px] object-contain sm:h-28 sm:max-w-[460px]"
                            />
                        </Link>
                        <span className="hidden h-14 w-px bg-black/10 lg:block" />
                    </div>

                    {/* Desktop links */}
                    <ul className="hidden flex-1 items-center justify-center gap-1.5 lg:flex">
                        {navLinks.map((link) => {
                            const hasDropdown = Boolean(link.dropdownKey);
                            const isOpen = desktopDropdown === link.dropdownKey;

                            return (
                                <li
                                    key={link.label}
                                    className="relative list-none"
                                    onMouseEnter={() => hasDropdown && setDesktopDropdown(link.dropdownKey)}
                                    onMouseLeave={() => hasDropdown && setDesktopDropdown(null)}
                                >
                                    <NavLink
                                        to={link.to}
                                        end={link.to === "/"}
                                        onClick={() => setDesktopDropdown(null)}
                                        className={({ isActive }) =>
                                            `group relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-xl font-extrabold tracking-wide no-underline transition-all duration-300 hover:-translate-y-0.5 ${
                                                isActive
                                                    ? "bg-[#C41620] text-white shadow-lg shadow-[#C41620]/25"
                                                    : "text-[#222222] hover:bg-[#F5F5F5] hover:text-[#C41620]"
                                            }`
                                        }
                                    >
                                        <span>{link.label}</span>
                                        {hasDropdown && (
                                            <ChevronDown
                                                className={`h-4 w-4 transition-transform duration-200 ${
                                                    isOpen ? "rotate-180" : ""
                                                }`}
                                            />
                                        )}
                                    </NavLink>

                                    {/* Desktop Dropdown Panel — Brand Red Unique Industrial Design */}
                                    {hasDropdown && isOpen && (
                                        <div className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3">
                                            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#C41620] text-white shadow-2xl">
                                                {/* Top Brand Red Header */}
                                                <div className="flex items-center justify-between border-b border-white/20 bg-[#C41620] px-5 py-3 text-white">
                                                    <span className="flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider">
                                                        <span className="h-2 w-2 rounded-full bg-white" />
                                                        {link.label} Catalogue
                                                    </span>
                                                    <Link
                                                        to={link.to}
                                                        onClick={() => setDesktopDropdown(null)}
                                                        className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#C41620] no-underline transition-colors hover:bg-[#222222] hover:text-white"
                                                    >
                                                        View All
                                                        <ArrowRight className="h-3.5 w-3.5" />
                                                    </Link>
                                                </div>

                                                {/* Products Dropdown */}
                                                {link.dropdownKey === "products" && (
                                                    <div className="grid grid-cols-2 gap-2 p-3.5">
                                                        {products.map((p) => (
                                                            <Link
                                                                key={p.slug}
                                                                to={`/products/${p.slug}`}
                                                                onClick={() => setDesktopDropdown(null)}
                                                                className="group/item flex items-center justify-between rounded-xl border border-white/20 bg-[#C41620] px-3.5 py-2.5 text-sm font-bold text-white no-underline transition-all duration-200 hover:bg-white hover:text-[#C41620]"
                                                            >
                                                                <span>{p.name}</span>
                                                                <ArrowRight className="h-3.5 w-3.5 opacity-70 transition-all group-hover/item:translate-x-0.5 group-hover/item:opacity-100" />
                                                            </Link>
                                                        ))}
                                                    </div>
                                                )}

                                                {/* Materials Dropdown */}
                                                {link.dropdownKey === "materials" && (
                                                    <div className="grid grid-cols-2 gap-2 p-3.5">
                                                        {allMaterials.map((m) => (
                                                            <Link
                                                                key={m.slug}
                                                                to={`/materials/${m.slug}`}
                                                                onClick={() => setDesktopDropdown(null)}
                                                                className="group/item flex items-center justify-between rounded-xl border border-white/20 bg-[#C41620] px-3.5 py-2.5 text-sm font-bold text-white no-underline transition-all duration-200 hover:bg-white hover:text-[#C41620]"
                                                            >
                                                                <span>{m.name}</span>
                                                                <ArrowRight className="h-3.5 w-3.5 opacity-70 transition-all group-hover/item:translate-x-0.5 group-hover/item:opacity-100" />
                                                            </Link>
                                                        ))}
                                                    </div>
                                                )}

                                                {/* Certificates Dropdown */}
                                                {link.dropdownKey === "certificates" && (
                                                    <div className="flex flex-col gap-2 p-3.5">
                                                        {certificateItems.map((item) => {
                                                            const Icon = item.icon;
                                                            return item.external ? (
                                                                <a
                                                                    key={item.label}
                                                                    href={item.to}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    onClick={() => setDesktopDropdown(null)}
                                                                    className="flex items-center gap-3 rounded-xl border border-white/20 bg-[#C41620] px-3.5 py-2.5 text-sm font-bold text-white no-underline transition-all duration-200 hover:bg-white hover:text-[#C41620]"
                                                                >
                                                                    <Icon className="h-4 w-4 shrink-0" />
                                                                    {item.label}
                                                                </a>
                                                            ) : (
                                                                <Link
                                                                    key={item.label}
                                                                    to={item.to}
                                                                    onClick={() => setDesktopDropdown(null)}
                                                                    className="flex items-center gap-3 rounded-xl border border-white/20 bg-[#C41620] px-3.5 py-2.5 text-sm font-bold text-white no-underline transition-all duration-200 hover:bg-white hover:text-[#C41620]"
                                                                >
                                                                    <Icon className="h-4 w-4 shrink-0" />
                                                                    {item.label}
                                                                </Link>
                                                            );
                                                        })}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>

                    {/* Right: CTA + hamburger */}
                    <div className="flex shrink-0 items-center gap-3">
                        <Link
                            to="/contact"
                            className="group relative hidden items-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-[#C41620] px-6 py-3.5 text-base font-bold text-white no-underline shadow-lg shadow-[#C41620]/20 transition-all duration-300 hover:bg-[#a5121a] hover:shadow-[#C41620]/40 active:scale-[0.97] lg:inline-flex"
                        >
                            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                            <span className="relative z-10">Get a Quote</span>
                            <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>

                        <button
                            type="button"
                            aria-label="Open menu"
                            onClick={() => setOpen(true)}
                            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/10 text-[#222222] transition-colors duration-200 hover:border-[#C41620]/40 hover:bg-[#F5F5F5] lg:hidden"
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>
                </nav>

                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#C41620]/30 to-transparent" />
            </header>

            {/* Mobile slide-in menu */}
            <div
                className={`fixed inset-0 z-[70] lg:hidden ${open ? "" : "pointer-events-none"}`}
                aria-hidden={!open}
            >
                <div
                    onClick={closeMenu}
                    className={`absolute inset-0 bg-[#222222]/60 backdrop-blur-sm transition-opacity duration-300 ${
                        open ? "opacity-100" : "opacity-0"
                    }`}
                />

                <aside
                    className={`absolute right-0 top-0 flex h-[100dvh] w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
                        open ? "translate-x-0" : "translate-x-full"
                    }`}
                >
                    <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
                        <img
                            src="/images/logo.jpg"
                            alt="SM Metal Impex"
                            className="h-12 w-auto object-contain"
                        />
                        <button
                            type="button"
                            aria-label="Close menu"
                            onClick={closeMenu}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F5F5] text-[#222222] transition-colors duration-200 hover:bg-[#C41620] hover:text-white"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    <ul className="flex-1 list-none space-y-1.5 overflow-y-auto px-4 py-6">
                        {navLinks.map((link, i) => {
                            const hasDropdown = Boolean(link.dropdownKey);
                            const isExpanded = mobileAccordion === link.dropdownKey;

                            return (
                                <li key={link.label} className="list-none">
                                    <div className="flex items-center justify-between rounded-lg hover:bg-[#F5F5F5]">
                                        <NavLink
                                            to={link.to}
                                            end={link.to === "/"}
                                            onClick={closeMenu}
                                            className={({ isActive }) =>
                                                `flex flex-1 items-center gap-3 px-4 py-3.5 text-xl font-extrabold no-underline ${
                                                    isActive ? "text-[#C41620]" : "text-[#222222]"
                                                }`
                                            }
                                        >
                                            <span className="font-display text-sm font-extrabold text-[#C41620]/60">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            {link.label}
                                        </NavLink>

                                        {hasDropdown ? (
                                            <button
                                                type="button"
                                                aria-label={`Toggle ${link.label} submenu`}
                                                onClick={() =>
                                                    setMobileAccordion(isExpanded ? null : link.dropdownKey)
                                                }
                                                className="mr-2 flex h-10 w-10 items-center justify-center rounded-lg text-[#C41620] hover:bg-black/5"
                                            >
                                                <ChevronDown
                                                    className={`h-5 w-5 transition-transform duration-200 ${
                                                        isExpanded ? "rotate-180" : ""
                                                    }`}
                                                />
                                            </button>
                                        ) : (
                                            <ArrowRight className="mr-4 h-5 w-5 text-[#C41620]/60" />
                                        )}
                                    </div>

                                    {/* Mobile Submenu */}
                                    {hasDropdown && isExpanded && (
                                        <div className="ml-6 mt-1 space-y-1 border-l-2 border-[#C41620]/30 pl-3">
                                            {link.dropdownKey === "products" &&
                                                products.map((p) => (
                                                    <Link
                                                        key={p.slug}
                                                        to={`/products/${p.slug}`}
                                                        onClick={closeMenu}
                                                        className="block rounded-md px-3 py-2 text-sm font-bold text-[#222222]/80 no-underline hover:bg-[#F5F5F5] hover:text-[#C41620]"
                                                    >
                                                        {p.name}
                                                    </Link>
                                                ))}

                                            {link.dropdownKey === "materials" &&
                                                allMaterials.map((m) => (
                                                    <Link
                                                        key={m.slug}
                                                        to={`/materials/${m.slug}`}
                                                        onClick={closeMenu}
                                                        className="block rounded-md px-3 py-2 text-sm font-bold text-[#222222]/80 no-underline hover:bg-[#F5F5F5] hover:text-[#C41620]"
                                                    >
                                                        {m.name}
                                                    </Link>
                                                ))}

                                            {link.dropdownKey === "certificates" &&
                                                certificateItems.map((item) =>
                                                    item.external ? (
                                                        <a
                                                            key={item.label}
                                                            href={item.to}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            onClick={closeMenu}
                                                            className="block rounded-md px-3 py-2 text-sm font-bold text-[#222222]/80 no-underline hover:bg-[#F5F5F5] hover:text-[#C41620]"
                                                        >
                                                            {item.label}
                                                        </a>
                                                    ) : (
                                                        <Link
                                                            key={item.label}
                                                            to={item.to}
                                                            onClick={closeMenu}
                                                            className="block rounded-md px-3 py-2 text-sm font-bold text-[#222222]/80 no-underline hover:bg-[#F5F5F5] hover:text-[#C41620]"
                                                        >
                                                            {item.label}
                                                        </Link>
                                                    )
                                                )}
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>

                    <div className="border-t border-black/5 p-5">
                        <Link
                            to="/contact"
                            onClick={closeMenu}
                            className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#C41620] px-6 py-4 text-base font-extrabold tracking-wide text-white no-underline shadow-lg shadow-[#C41620]/25 transition-all duration-300 hover:bg-[#a5121a] hover:shadow-[#C41620]/40 active:scale-[0.97]"
                        >
                            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                            <span className="relative z-10">Get a Quote</span>
                            <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </aside>
            </div>
        </>
    );
}
