import { FlaskConical, Cog, Wrench, Lightbulb, Factory, CheckCircle2 } from "lucide-react";

// Content is taken directly from the supplied SM Metal Impex About Us text.
// No claims, figures or certifications have been invented.

const rdPoints = [
    { icon: Cog, text: "Modern technical facilities" },
    { icon: Wrench, text: "Professionally managed workshop with technically skilled team" },
    { icon: FlaskConical, text: "Development of Flow-Control Systems" },
    { icon: Cog, text: "Valve Automation" },
    { icon: Factory, text: "Industrial Valves" },
    { icon: Lightbulb, text: "In-house designing and development with ultramodern tools" },
];

export default function ResearchDevelopment() {
    return (
        <section
            id="research-development"
            className="w-full bg-brand-light py-16 sm:py-20 lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">

                    {/* Left: image with red offset frame */}
                    <div className="relative order-2 lg:order-1 lg:col-span-5">
                        <div className="absolute -left-5 -top-5 hidden h-full w-full rounded-2xl bg-brand-red lg:block" />
                        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                            <img
                                src="/images/about/research.jpg"
                                alt="SM Metal Impex — Research and Development"
                                loading="lazy"
                                className="h-[300px] w-full object-cover sm:h-[400px] lg:h-[500px]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent" />
                        </div>
                    </div>

                    {/* Right: content */}
                    <div className="order-1 lg:order-2 lg:col-span-7">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                            <span className="block h-[2px] w-7 bg-brand-red" />
                            Research &amp; Development
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-dark sm:text-4xl">
                            Innovation That Drives Continual Improvement
                        </h2>
                        <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-dark/70 sm:text-lg">
                            Research and Development at SM Metal Impex is based on modern technical
                            facilities and a professionally managed workshop with a team of
                            technically skilled people in the relevant field.
                        </p>

                        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                            {rdPoints.map((point) => (
                                <li
                                    key={point.text}
                                    className="flex items-start gap-3 rounded-lg border border-black/5 bg-white p-4 shadow-sm"
                                >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand-red/10 text-brand-red">
                                        <point.icon className="h-4 w-4" />
                                    </span>
                                    <span className="text-sm font-semibold leading-snug text-brand-dark">
                                        {point.text}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        {/* Quote block */}
                        <div className="mt-8 rounded-xl border-l-4 border-brand-red bg-white p-6 shadow-sm">
                            <p className="font-display text-lg font-bold leading-snug text-brand-dark sm:text-xl">
                                &ldquo;Innovation generates continual improvement — and this is precisely
                                the creed that sustains our work ethic.&rdquo;
                            </p>
                            <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-brand-dark/65">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                                Quality is taken very seriously by the company, especially as we work in
                                tandem with customers&apos; quality requirements.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}