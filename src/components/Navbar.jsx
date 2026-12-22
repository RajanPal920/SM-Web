import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Materials", href: "#materials" },
    { label: "Certificates", href: "#certificates" },
    { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const closeMenu = () => setOpen(false);

    // Lock body scroll when menu is open
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/95 backdrop-blur-md">
                {/* Main bar */}
                <nav className="mx-auto flex h-30 w-full max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">

                    {/* Logo */}
                    <a
                        href="#home"
                        onClick={closeMenu}
                        className="flex shrink-0 items-center"
                        aria-label="SM Metal Impex Home"
                    >
                        <img
                            src="/images/logo.jpg"
                            alt="SM Metal Impex"
                            className="h-20 w-auto max-w-[320px] object-contain sm:h-28 sm:max-w-[460px]"
                        />
                    </a>

                    {/* Desktop links */}
                    <ul className="hidden flex-1 items-center justify-center gap-5 lg:flex">
                        {navLinks.map((link) => (
                            <li key={link.label} className="list-none">
                                <a
                                    href={link.href}
                                    className="group relative inline-block whitespace-nowrap px-1 py-2.5 text-xl font-extrabold tracking-wide text-[#222222] no-underline transition-all duration-300 hover:-translate-y-0.5 hover:text-[#C41620]"
                                >
                                    <span className="relative z-10">{link.label}</span>
                                    <span className="absolute bottom-0 left-0 h-[2.5px] w-0 bg-[#C41620] transition-all duration-300 ease-out group-hover:w-full" />
                                    <span className="absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 scale-0 rounded-full bg-[#C41620] transition-transform duration-300 group-hover:scale-100" />
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* CTA + hamburger */}
                    <div className="flex shrink-0 items-center gap-3">
                        <a
                            href="#quote"
                            className="group relative hidden items-center gap-2 overflow-hidden whitespace-nowrap rounded-md bg-[#C41620] px-6 py-3.5 text-base font-bold text-white no-underline shadow-lg shadow-[#C41620]/20 transition-all duration-300 hover:bg-[#a5121a] hover:shadow-[#C41620]/40 active:scale-[0.97] lg:inline-flex"
                        >
                            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                            <span className="relative z-10">Get a Quote</span>
                            <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </a>

                        <button
                            type="button"
                            aria-label="Open menu"
                            onClick={() => setOpen(true)}
                            className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-black/10 text-[#222222] transition-colors duration-200 hover:bg-[#F5F5F5] lg:hidden"
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile slide-in menu — rendered outside header for correct z-index & fixed positioning */}
            <div
                className={`fixed inset-0 z-[70] lg:hidden ${open ? "" : "pointer-events-none"}`}
                aria-hidden={!open}
            >
                {/* Backdrop */}
                <div
                    onClick={closeMenu}
                    className={`absolute inset-0 bg-[#222222]/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"
                        }`}
                />

                {/* Slide-in panel from right */}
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
                            className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#F5F5F5] text-[#222222] transition-colors duration-200 hover:bg-[#C41620] hover:text-white"
                        >
                            <X className="h-6 w-6" />
                        </button>
                    </div>

                    <ul className="flex-1 list-none space-y-1.5 overflow-y-auto px-4 py-6">
                        {navLinks.map((link) => (
                            <li key={link.label} className="list-none">
                                <a
                                    href={link.href}
                                    onClick={closeMenu}
                                    className="flex items-center justify-between rounded-lg px-4 py-4 text-2xl font-extrabold text-[#222222] no-underline transition-all duration-200 hover:translate-x-1 hover:bg-[#F5F5F5] hover:text-[#C41620]"
                                >
                                    {link.label}
                                    <ArrowRight className="h-5 w-5 text-[#C41620]/60" />
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="border-t border-black/5 p-5">
                        <a
                            href="#quote"
                            onClick={closeMenu}
                            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#C41620] px-6 py-4 text-base font-bold text-white no-underline transition-all duration-300 hover:bg-[#a5121a]"
                        >
                            Get a Quote
                            <ArrowRight className="h-5 w-5" />
                        </a>
                    </div>
                </aside>
            </div>
        </>
    );
}