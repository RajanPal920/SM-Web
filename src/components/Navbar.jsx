import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Products", to: "/products" },
    { label: "Materials", to: "/materials" },
    { label: "Certificates", to: "/certificates" },
    { label: "Contact Us", to: "/contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const closeMenu = () => setOpen(false);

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

                    {/* Logo + vertical red divider */}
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

                    {/* Desktop links — pill hover + active */}
                    <ul className="hidden flex-1 items-center justify-center gap-2 lg:flex">
                        {navLinks.map((link) => (
                            <li key={link.label} className="list-none">
                                <NavLink
                                    to={link.to}
                                    end={link.to === "/"}
                                    className={({ isActive }) =>
                                        `group relative inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-xl font-extrabold tracking-wide no-underline transition-all duration-300 hover:-translate-y-0.5 ${isActive
                                            ? "bg-[#C41620] text-white shadow-lg shadow-[#C41620]/25"
                                            : "text-[#222222] hover:bg-[#F5F5F5] hover:text-[#C41620]"
                                        }`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            <span className="relative z-10">{link.label}</span>
                                            {/* Small red dot before the label (only active) */}
                                            {isActive && (
                                                <span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white" />
                                            )}
                                        </>
                                    )}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* Right: CTA + hamburger */}
                    <div className="flex shrink-0 items-center gap-3">
                        <Link
                            to="/contact"
                            className="group relative hidden items-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-[#C41620] px-6 py-3.5 text-base font-bold text-white no-underline shadow-lg shadow-[#C41620]/20 transition-all duration-300 hover:bg-[#a5121a] hover:shadow-[#C41620]/40 active:scale-[0.97] lg:inline-flex"
                        >
                            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                            {/* small white dot indicator */}
                            <span className="relative z-10 inline-block h-1.5 w-1.5 rounded-full bg-white/80" />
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

                {/* Bottom accent line — full width thin red */}
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#C41620]/30 to-transparent" />
            </header>

            {/* Mobile slide-in menu */}
            <div
                className={`fixed inset-0 z-[70] lg:hidden ${open ? "" : "pointer-events-none"}`}
                aria-hidden={!open}
            >
                <div
                    onClick={closeMenu}
                    className={`absolute inset-0 bg-[#222222]/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"
                        }`}
                />

                <aside
                    className={`absolute right-0 top-0 flex h-[100dvh] w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"
                        }`}
                >
                    <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
                        <img
                            src="/images/logo.jpg"
                            alt="SM Metal Impex"
                            className="h-16 w-auto max-w-[220px] object-contain"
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
                        {navLinks.map((link, i) => (
                            <li key={link.label} className="list-none">
                                <NavLink
                                    to={link.to}
                                    end={link.to === "/"}
                                    onClick={closeMenu}
                                    className={({ isActive }) =>
                                        `flex items-center justify-between rounded-lg px-4 py-4 text-2xl font-extrabold no-underline transition-all duration-200 hover:translate-x-1 hover:bg-[#F5F5F5] hover:text-[#C41620] ${isActive ? "text-[#C41620]" : "text-[#222222]"
                                        }`
                                    }
                                >
                                    <span className="flex items-center gap-3">
                                        <span className="font-display text-sm font-extrabold text-[#C41620]/60">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        {link.label}
                                    </span>
                                    <ArrowRight className="h-5 w-5 text-[#C41620]/60" />
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    <div className="border-t border-black/5 p-5">
                        <Link
                            to="/contact"
                            onClick={closeMenu}
                            className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#C41620] px-6 py-4 text-base font-extrabold tracking-wide text-white no-underline shadow-lg shadow-[#C41620]/25 transition-all duration-300 hover:bg-[#a5121a] hover:shadow-[#C41620]/40 active:scale-[0.97]"
                        >
                            {/* Shine effect */}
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