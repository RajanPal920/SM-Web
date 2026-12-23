import { useEffect } from "react";
import { X, ExternalLink, Download, FileText } from "lucide-react";

export default function CertificateViewer({ certificate, onClose }) {
    // Escape key closes + body scroll lock
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev || "";
        };
    }, [onClose]);

    if (!certificate) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={certificate.title}
        >
            {/* Backdrop — click closes */}
            <div
                onClick={onClose}
                className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />

            {/* Modal panel */}
            <div className="relative flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
                {/* Top bar */}
                <div className="flex items-center justify-between gap-3 border-b border-black/10 px-4 py-3 sm:px-6">
                    <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                            <FileText className="h-4 w-4" />
                        </span>
                        <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-red">
                                Certificate
                            </p>
                            <p className="text-sm font-extrabold text-brand-dark sm:text-base">
                                {certificate.title}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <a
                            href={certificate.file}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden items-center gap-1.5 rounded-md border border-black/10 px-3 py-2 text-xs font-bold text-brand-dark no-underline transition-colors hover:border-brand-red hover:text-brand-red sm:inline-flex"
                        >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Open in New Tab
                        </a>
                        <a
                            href={certificate.file}
                            download
                            className="hidden items-center gap-1.5 rounded-md border border-black/10 px-3 py-2 text-xs font-bold text-brand-dark no-underline transition-colors hover:border-brand-red hover:text-brand-red sm:inline-flex"
                        >
                            <Download className="h-3.5 w-3.5" />
                            Download
                        </a>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-black/5 text-brand-dark transition-colors hover:bg-brand-red hover:text-white"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* PDF body — iframe for desktop; fallback actions shown on mobile */}
                <div className="flex-1 overflow-hidden bg-brand-light">
                    <iframe
                        src={`${certificate.file}#view=FitH`}
                        title={certificate.title}
                        className="hidden h-full w-full sm:block"
                    />

                    {/* Mobile fallback */}
                    <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center sm:hidden">
                        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-red text-white">
                            <FileText className="h-8 w-8" />
                        </span>
                        <p className="text-base font-extrabold text-brand-dark">
                            {certificate.title}
                        </p>
                        <p className="max-w-xs text-sm leading-relaxed text-brand-dark/65">
                            Inline PDF viewing is not reliable on mobile browsers. Use the
                            buttons below to open or download the original file.
                        </p>
                        <div className="mt-2 flex flex-col gap-3">
                            <a
                                href={certificate.file}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red px-6 py-3 text-sm font-bold text-white no-underline"
                            >
                                <ExternalLink className="h-4 w-4" />
                                Open PDF in New Tab
                            </a>
                            <a
                                href={certificate.file}
                                download
                                className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-brand-dark/15 px-6 py-3 text-sm font-bold text-brand-dark no-underline"
                            >
                                <Download className="h-4 w-4" />
                                Download Certificate
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom bar for mobile */}
                <div className="flex items-center justify-center gap-2 border-t border-black/10 px-4 py-3 sm:hidden">
                    <a
                        href={certificate.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-brand-red px-4 py-2 text-xs font-bold text-white no-underline"
                    >
                        <ExternalLink className="h-3.5 w-3.5" />
                        New Tab
                    </a>
                    <a
                        href={certificate.file}
                        download
                        className="inline-flex items-center gap-1.5 rounded-md border border-black/10 px-4 py-2 text-xs font-bold text-brand-dark no-underline"
                    >
                        <Download className="h-3.5 w-3.5" />
                        Download
                    </a>
                </div>
            </div>
        </div>
    );
}