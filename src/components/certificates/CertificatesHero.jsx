import { ArrowDown, FileText, ShieldCheck, Award, ArrowUpRight } from "lucide-react";

// Content is factual — based on the actual certificate documents supplied.
// No registration numbers, dates or claims have been invented.

export default function CertificatesHero() {
    return (
        <section
            id="certificates-hero"
            className="relative w-full overflow-hidden bg-brand-red"
        >
            {/* Soft radial highlights */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-40 right-1/4 h-[520px] w-[520px] rounded-full bg-black/10 blur-3xl"
            />

            {/* Diagonal lines pattern */}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(45deg, #ffffff 0 1px, transparent 1px 22px)",
                }}
            />

            <div className="relative mx-auto w-full max-w-[1500px] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">

                    {/* ================= LEFT — TEXT ================= */}
                    <div className="order-2 lg:order-1 lg:col-span-5">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/90 animate-industryFade motion-reduce:animate-none">
                            <span className="block h-[2px] w-7 bg-white" />
                            Our Certifications
                        </span>

                        <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl animate-industryFade motion-reduce:animate-none [animation-delay:80ms]">
                            <span className="text-black">Our Commitment</span> to
                            <span className="block text-white/80"> Quality &amp; Trust</span>
                        </h1>

                        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg animate-industryFade motion-reduce:animate-none [animation-delay:160ms]">
                            SM Metal Impex displays its available registration and quality
                            certification documents — the Udyam Registration Certificate and
                            the ISO 9001 Certificate.
                        </p>

                        {/* CTA */}
                        <div className="mt-8 animate-industryFade motion-reduce:animate-none [animation-delay:240ms]">
                            <a
                                href="#certificate-showcase"
                                className="group inline-flex items-center gap-2 rounded-md bg-white px-7 py-3.5 text-base font-bold text-brand-red no-underline shadow-lg shadow-black/15 transition-all duration-300 hover:bg-brand-light hover:shadow-black/25 active:scale-[0.97]"
                            >
                                View Our Certificates
                                <ArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" />
                            </a>
                        </div>

                        {/* Highlight chips */}
                        <div className="mt-6 flex flex-wrap gap-3 animate-industryFade motion-reduce:animate-none [animation-delay:320ms]">
                            <div className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-sm">
                                <ShieldCheck className="h-4 w-4 text-white" />
                                <span className="text-sm font-bold text-white">ISO 9001 Certified</span>
                            </div>
                            <div className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-sm">
                                <Award className="h-4 w-4 text-white" />
                                <span className="text-sm font-bold text-white">Udyam Registered</span>
                            </div>
                        </div>
                    </div>

                    {/* ================= RIGHT — DOCUMENT VISUAL ================= */}
                    <div className="relative order-1 lg:order-2 lg:col-span-7 animate-industryFade motion-reduce:animate-none [animation-delay:200ms]">
                        {/* Dark offset frame */}
                        <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl bg-brand-dark/50 lg:block" />

                        {/* Visual container — same size as Products hero image */}
                        <div className="relative h-[300px] overflow-hidden rounded-2xl bg-[#1a0d0d] shadow-2xl sm:h-[400px] lg:h-[500px]">
                            {/* Red glow inside */}
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-red/30 blur-3xl"
                            />

                            {/* Two tilted document panels */}
                            <div className="relative h-full w-full">
                                {/* Back document */}
                                <div className="absolute left-[8%] top-[18%] w-[52%] max-w-[280px] -rotate-6 rounded-xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-sm transition-transform duration-500 hover:-translate-y-1 hover:rotate-[-8deg]">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                            <Award className="h-5 w-5" />
                                        </span>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                                                Document
                                            </p>
                                            <p className="text-sm font-bold text-white">
                                                Udyam Registration
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-4 space-y-2">
                                        <span className="block h-1.5 w-full rounded bg-white/10" />
                                        <span className="block h-1.5 w-4/5 rounded bg-white/10" />
                                        <span className="block h-1.5 w-3/5 rounded bg-white/10" />
                                        <span className="block h-1.5 w-full rounded bg-white/10" />
                                        <span className="block h-1.5 w-2/3 rounded bg-white/10" />
                                    </div>
                                    <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-brand-red">
                                        <FileText className="h-3.5 w-3.5" />
                                        PDF
                                    </div>
                                </div>

                                {/* Front document */}
                                <div className="absolute bottom-[12%] right-[6%] w-[56%] max-w-[300px] rotate-3 rounded-xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-sm transition-transform duration-500 hover:-translate-y-1 hover:rotate-[5deg]">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                            <ShieldCheck className="h-5 w-5" />
                                        </span>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-white/50">
                                                Certificate
                                            </p>
                                            <p className="text-sm font-bold text-white">ISO 9001</p>
                                        </div>
                                    </div>
                                    <div className="mt-4 space-y-2">
                                        <span className="block h-1.5 w-full rounded bg-white/15" />
                                        <span className="block h-1.5 w-5/6 rounded bg-white/15" />
                                        <span className="block h-1.5 w-3/4 rounded bg-white/15" />
                                        <span className="block h-1.5 w-full rounded bg-white/15" />
                                        <span className="block h-1.5 w-1/2 rounded bg-white/15" />
                                    </div>
                                    <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-brand-red">
                                        <FileText className="h-3.5 w-3.5" />
                                        PDF
                                    </div>
                                </div>
                            </div>

                            {/* Floating white badge bottom-left (same as Products hero) */}
                            <div className="absolute bottom-5 left-5 z-10 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                    <ArrowUpRight className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
                                        Verified
                                    </p>
                                    <p className="text-sm font-bold text-brand-dark">
                                        Quality Documents
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}