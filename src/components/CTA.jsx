import { ArrowUpRight, ArrowRight, Phone, Mail, MapPin } from "lucide-react";

const contactPersons = [
    {
        role: "DIRECTOR",
        name: "Mr. C.B. Bishnoi",
        phone: "+91 8080801271",
        tel: "+918080801271",
    },
    {
        role: "CONTACT PERSON",
        name: "Mr. Vishnu",
        phone: "+91 96387 61754",
        tel: "+919638761754",
    },
];

export default function CTA() {
    return (
        <section
            id="contact"
            className="w-full bg-[#161616] py-16 sm:py-20 lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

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
                        href="#contact-details"
                        className="group inline-flex items-center gap-2 text-base font-bold text-white no-underline transition-colors duration-300 hover:text-brand-red"
                    >
                        Contact Our Team
                        <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                </div>

                {/* Divider */}
                <div className="my-10 h-px w-full bg-white/10" />

                {/* Contact persons row */}
                <div id="contact-details" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {contactPersons.map((person) => (
                        <div key={person.tel}>
                            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">
                                {person.role}
                            </p>
                            <p className="mt-2 font-display text-xl font-extrabold text-white">
                                {person.name}
                            </p>
                            <a
                                href={`tel:${person.tel}`}
                                className="mt-1.5 inline-block text-sm font-medium text-white/75 no-underline transition-colors hover:text-brand-red"
                            >
                                {person.phone}
                            </a>
                        </div>
                    ))}
                </div>

                {/* Optional: subtle extra contact info strip (emails + address) */}
                <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/65 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
                    <a
                        href="mailto:sales@smmetalimpex.in"
                        className="inline-flex items-center gap-2 no-underline transition-colors hover:text-brand-red"
                    >
                        <Mail className="h-4 w-4 text-brand-red" />
                        sales@smmetalimpex.in
                    </a>
                    <a
                        href="tel:+912266362756"
                        className="inline-flex items-center gap-2 no-underline transition-colors hover:text-brand-red"
                    >
                        <Phone className="h-4 w-4 text-brand-red" />
                        +91-22-6636 2756
                    </a>
                    <span className="inline-flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                        Plot No. 1507, Steel Yard Road, Kalamboli, Raigad, Maharashtra - 410218
                    </span>
                </div>

            </div>
        </section>
    );
}