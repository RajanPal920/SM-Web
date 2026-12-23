import { ArrowUpRight, ArrowRight } from "lucide-react";

export default function CTA() {
    return (
        <section
            id="contact"
            className="relative w-full overflow-hidden bg-[#161616] py-12 sm:py-14 lg:py-16"
        >
            {/* Background image */}
            <img
                src="/images/banners/cta.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Subtle overlay — keeps image visible while text stays readable */}
            <div className="absolute inset-0 bg-[#161616]/55" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#161616]/90 via-[#161616]/50 to-[#161616]/20" />

            {/* Content */}
            <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

                {/* Top row: Company badge + GET IN TOUCH */}
                <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center rounded-full bg-brand-red/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-red">
                        SM METAL IMPEX
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                        GET IN TOUCH
                    </span>
                </div>

                {/* Main heading */}
                <h2 className="mt-6 max-w-4xl font-display text-3xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
                    LET&apos;S BUILD YOUR NEXT INDUSTRIAL SUPPLY SOLUTION.
                </h2>

                {/* Description */}
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                    Looking for reliable metal products and supply solutions? Connect with our
                    team to discuss your requirements.
                </p>

                {/* CTA buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-5">
                    <a
                        href="mailto:sales@smmetalimpex.in?subject=Quotation%20Request%20-%20SM%20Metal%20Impex"
                        className="group inline-flex items-center gap-2.5 rounded-md bg-brand-red px-7 py-4 text-base font-bold text-white no-underline transition-all duration-300 hover:bg-[#a5121a] active:scale-[0.98]"
                    >
                        Request a Quote
                        <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <a
                        href="/contact"
                        className="group inline-flex items-center gap-2 rounded-md border-2 border-white/60 bg-white/10 px-7 py-4 text-base font-bold text-white no-underline backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-brand-dark active:scale-[0.98]"
                    >
                        Contact Our Team
                        <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                </div>

            </div>
        </section>
    );
}