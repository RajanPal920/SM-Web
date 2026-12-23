import { useState } from "react";
import CertificateCard from "./CertificateCard";
import CertificateViewer from "./CertificateViewer";

const certificates = [
    {
        title: "Udyam Registration Certificate",
        description:
            "Udyam Registration Certificate issued to SM Metal Impex. View the original document for complete details.",
        file: "/certificate/Udyam-Certificate.pdf",
        icon: "udyam",
    },
    {
        title: "ISO 9001 Certificate",
        description:
            "ISO 9001 Certificate issued to SM Metal Impex. View the original certificate for complete details.",
        file: "/certificate/9001-Certificate.pdf",
        icon: "iso",
    },
];

export default function CertificateShowcase() {
    const [viewing, setViewing] = useState(null);

    return (
        <section id="certificate-showcase" className="w-full bg-white py-16 sm:py-20 lg:py-24">
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

                {/* Header */}
                <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                            <span className="block h-[2px] w-7 bg-brand-red" />
                            Official Documents
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                            Our <span className="text-brand-red">Certificates</span>
                        </h2>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-dark/65 sm:text-lg">
                            Click any certificate to view the original document. You can also
                            open it in a new tab or download it.
                        </p>
                    </div>
                </div>

                {/* Cards — asymmetric 2-up on desktop */}
                <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
                    {certificates.map((cert, i) => (
                        <CertificateCard
                            key={cert.title}
                            certificate={cert}
                            index={i}
                            onView={() => setViewing(cert)}
                        />
                    ))}
                </div>
            </div>

            {/* Modal viewer */}
            {viewing && (
                <CertificateViewer
                    certificate={viewing}
                    onClose={() => setViewing(null)}
                />
            )}
        </section>
    );
}