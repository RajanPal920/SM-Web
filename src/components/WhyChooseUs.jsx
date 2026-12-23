import {
    Factory,
    ShieldCheck,
    Wrench,
    FileText,
    Users,
    Target,
    Award,
    Handshake,
    CheckCircle2,
    CircleDot,
} from "lucide-react";

const productLines = [
    "IBR Pipe Fittings",
    "Socket-weld Fittings",
    "Buttweld Fittings",
    "IBR Flanges",
];

const testingEquipment = [
    "X-Ray Examination Equipment",
    "PMI Equipment",
    "Magnetic Particle Test",
    "Penetrant Test Examination",
    "Antistatic Test",
    "Hardness Test Equipment",
    "Ultrasonic Testing Equipment",
    "Ferrite Content Test Equipment",
];

const services = [
    "Specialised Reports",
    "Drawings & Product Manuals",
    "Production Plans",
    "Site Unloading & Installation Guidance",
];

const visionPoints = [
    {
        number: "01",
        title: "World Pioneer",
        text: "To be the world pioneer of unparalleled valve manufacturing and supply.",
    },
    {
        number: "02",
        title: "Standard Setter",
        text: "Set the standard for product quality in the flow control industry.",
    },
    {
        number: "03",
        title: "Customer Expectation",
        text: "Surpass the service expectations of our customers.",
    },
    {
        number: "04",
        title: "Durable Relationships",
        text: "Forge durable relationships with customers, team members and community.",
    },
];

export default function WhyChooseUs() {
    return (
        <section
            id="why-choose-us"
            className="relative w-full overflow-hidden bg-brand-red py-16 sm:py-20 lg:py-24"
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

            <div className="relative mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

                {/* ================= HEADER ================= */}
                <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                            <span className="block h-[2px] w-7 bg-white" />
                            Why Choose Us
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                            <span className="text-black"> Built on Quality.</span>
                            <span className="text-white/80"> Driven by Consistency.</span>
                        </h2>
                    </div>
                    <p className="max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
                        Our key directive is complete customer satisfaction. We provide our
                        customers with products and services that conform to all requirements.
                    </p>
                </div>

                {/* ================= BODY — ASYMMETRICAL 7 / 5 ================= */}
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">

                    {/* ---------- Left (7/12): Self-Sufficient Manufacturer (DARK) ---------- */}
                    <div className="group relative overflow-hidden rounded-2xl bg-brand-dark p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-10 lg:col-span-7">
                        <span className="absolute left-0 top-0 h-full w-1 bg-white/70 transition-all duration-500 group-hover:w-1.5" />
                        <span className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-brand-red/40" />

                        <div className="relative">
                            <div className="flex items-start gap-4">
                                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white shadow-md">
                                    <Factory className="h-6 w-6" />
                                </span>
                                <div>
                                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                                        Self-Sufficient Manufacturer
                                    </h3>
                                    <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
                                        In-House Quality Assessment
                                    </p>
                                </div>
                            </div>

                            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/80 sm:text-base">
                                We are an Authorised Manufacturer of IBR Pipe Fittings, Socket-weld
                                Fittings, Buttweld Fittings and IBR Flanges. Our in-house assessment
                                experts measure the quality of our work throughout the manufacturing
                                process — plus final product testing.
                            </p>
                            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/80 sm:text-base">
                                Our experience, testing results and client feedback are used to support
                                the continuous improvement of products and manufacturing systems. With
                                our expertise in specialised consulting, clients receive support from the
                                plan stage to well past completion of tasks.
                            </p>

                            {/* Product lines chips */}
                            <div className="mt-7">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">
                                    Authorised Manufacturing Lines
                                </p>
                                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                                    {productLines.map((line) => (
                                        <div
                                            key={line}
                                            className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/5 px-4 py-3"
                                        >
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-red" />
                                            <span className="text-sm font-bold text-white">{line}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ---------- Right (5/12): Quality with Consistency (GLASS on red) ---------- */}
                    <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-white/10 p-6 backdrop-blur-sm sm:p-8 lg:col-span-5">
                        <div className="relative">
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-brand-red">
                                    <ShieldCheck className="h-5 w-5" />
                                </span>
                                <h3 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                                    Quality with Consistency
                                </h3>
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-white/85">
                                A complete range of in-house equipment is kept for monitoring quality
                                control — including:
                            </p>

                            <ul className="mt-4 space-y-2.5">
                                {testingEquipment.map((item) => (
                                    <li key={item} className="flex items-start gap-2.5">
                                        <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                                        <span className="text-sm font-medium leading-snug text-white/95">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-6 border-t border-white/15 pt-5">
                                <p className="text-sm italic leading-relaxed text-white/85">
                                    &ldquo;Quality is a full circle — no start, no end to our commitment
                                    to quality, and to setting new benchmarks.&rdquo;
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ================= SERVICE + VISION ROW ================= */}
                <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-7">

                    {/* ---------- Left (5/12): Excellence in Service (GLASS) ---------- */}
                    <div className="rounded-2xl border border-white/25 bg-white/10 p-6 backdrop-blur-sm sm:p-8 lg:col-span-5">
                        <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-brand-red">
                                <Wrench className="h-5 w-5" />
                            </span>
                            <h3 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                                Excellence in Service
                            </h3>
                        </div>

                        <p className="mt-4 text-[15px] leading-relaxed text-white/85">
                            Timely, remarkable and proficient after-sales service — with complete
                            sets of services for tasks delivered in time, and support from a skilled
                            workforce.
                        </p>

                        <ul className="mt-5 space-y-2.5">
                            {services.map((s) => (
                                <li
                                    key={s}
                                    className="flex items-center gap-2.5 rounded-lg bg-white/10 px-3.5 py-2.5"
                                >
                                    <FileText className="h-4 w-4 shrink-0 text-white" />
                                    <span className="text-sm font-semibold text-white">{s}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="mt-5 text-sm leading-relaxed text-white/75">
                            Our skilled workforce also provides quality follow-up of sold items,
                            site unloading and assessment, installation guidance, troubleshooting
                            and specialised training.
                        </p>
                    </div>

                    {/* ---------- Right (7/12): Commitment — numbered list (WHITE card on red) ---------- */}
                    <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8 lg:col-span-7">
                        <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                <Target className="h-5 w-5" />
                            </span>
                            <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-dark sm:text-2xl">
                                Our Commitment
                            </h3>
                        </div>

                        <div className="mt-5 divide-y divide-black/5">
                            {visionPoints.map((point) => (
                                <div
                                    key={point.number}
                                    className="group flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                                >
                                    <span className="font-display text-2xl font-extrabold leading-none text-brand-red transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                                        {point.number}
                                    </span>
                                    <div>
                                        <h4 className="text-base font-bold text-brand-dark">
                                            {point.title}
                                        </h4>
                                        <p className="mt-1 text-sm leading-relaxed text-brand-dark/65">
                                            {point.text}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 flex items-start gap-2.5 rounded-lg bg-brand-light px-4 py-3">
                            <Users className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                            <p className="text-sm font-medium leading-snug text-brand-dark/75">
                                We hire, develop and retain experienced and dedicated team members.
                            </p>
                        </div>
                    </div>
                </div>

                {/* ================= CLOSING STANDARDS STRIP ================= */}
                <div className="mt-6 flex flex-col items-start gap-3 rounded-xl border-l-4 border-white bg-white/10 px-5 py-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
                    <div className="flex items-start gap-3">
                        <Award className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                        <div>
                            <p className="text-sm font-bold uppercase tracking-[0.14em] text-white">
                                Standards &amp; Inspection
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-white/85">
                                We manufacture according to I.S, AGMA, DIN Standards and IPPS — with
                                third-party inspection available.
                            </p>
                        </div>
                    </div>
                    <Handshake className="hidden h-7 w-7 shrink-0 text-white sm:block" />
                </div>

            </div>
        </section>
    );
}