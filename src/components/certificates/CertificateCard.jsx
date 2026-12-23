import { FileText, ArrowRight, ShieldCheck, Award } from "lucide-react";

export default function CertificateCard({ certificate, index, onView }) {
    const Icon = certificate.icon === "iso" ? ShieldCheck : Award;

    return (
        <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/30 hover:shadow-xl">
            {/* Preview panel */}
            <div className="relative flex h-72 items-center justify-center overflow-hidden bg-brand-light sm:h-80">
                {/* Subtle diagonal lines */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(45deg, #222222 0 1px, transparent 1px 16px)",
                    }}
                />

                {/* Document shape */}
                <div className="relative z-10 flex w-[75%] max-w-[260px] flex-col items-center rounded-xl border border-black/10 bg-white p-6 shadow-lg transition-transform duration-500 group-hover:scale-105">
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-red text-white">
                        <Icon className="h-7 w-7" />
                    </span>
                    <p className="mt-4 text-center text-sm font-extrabold leading-tight text-brand-dark">
                        {certificate.title}
                    </p>
                    <div className="mt-3 flex items-center gap-1.5 rounded-full bg-brand-red/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-red">
                        <FileText className="h-3 w-3" />
                        PDF Document
                    </div>
                </div>

                {/* Number badge */}
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-md bg-brand-dark font-display text-sm font-extrabold text-white shadow-md transition-colors duration-300 group-hover:bg-brand-red">
                    {String(index + 1).padStart(2, "0")}
                </span>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-dark sm:text-2xl">
                    {certificate.title}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-brand-dark/65">
                    {certificate.description}
                </p>

                {/* Actions */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                        type="button"
                        onClick={onView}
                        className="group/btn inline-flex items-center gap-2 rounded-md bg-brand-red px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#a5121a] active:scale-[0.97]"
                    >
                        View Certificate
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                    <a
                        href={certificate.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-black/10 px-5 py-2.5 text-sm font-bold text-brand-dark no-underline transition-all duration-300 hover:border-brand-red hover:text-brand-red"
                    >
                        Open PDF
                    </a>
                </div>
            </div>

            {/* Red top accent */}
            <span className="absolute left-0 top-0 h-[3px] w-0 bg-brand-red transition-all duration-500 group-hover:w-full" />
        </article>
    );
}