import { Target, Eye, Clock, MessageSquare } from "lucide-react";

// Content is taken directly from the supplied SM Metal Impex About Us text.
// No claims, figures or certifications have been invented.

export default function MissionVision() {
    return (
        <section id="mission-vision" className="relative w-full overflow-hidden bg-brand-red py-16 sm:py-20 lg:py-24">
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

                {/* Header */}
                <div className="mb-12 max-w-2xl lg:mb-14">
                    <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                        <span className="block h-[2px] w-7 bg-white" />
                        Mission &amp; Vision
                    </span>
                    <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                        <span className="text-black">What Drives</span> <span className="text-white/80">SM Metal Impex</span>
                    </h2>
                </div>

                {/* Two asymmetric panels */}
                <div className="grid gap-6 lg:grid-cols-12 lg:gap-7">

                    {/* Mission — dark black on red */}
                    <div className="relative overflow-hidden rounded-2xl bg-brand-dark p-6 sm:p-8 lg:col-span-7">
                        <span className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-brand-red/40" />
                        <div className="relative">
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                                    <Target className="h-5 w-5" />
                                </span>
                                <h3 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                                    Our Mission
                                </h3>
                            </div>
                            <p className="mt-5 text-[15px] leading-relaxed text-white/85 sm:text-lg">
                                Our mission is to work together with you, to create an event that is a
                                truly distinctive reflection of your personal taste and style. We
                                welcome your ideas and plans so that we can turn your dreams into
                                reality.
                            </p>
                        </div>
                    </div>

                    {/* Vision — white/translucent card on red */}
                    <div className="rounded-2xl border border-white/25 bg-white/10 p-6 backdrop-blur-sm sm:p-8 lg:col-span-5">
                        <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-brand-red">
                                <Eye className="h-5 w-5" />
                            </span>
                            <h3 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                                Our Vision
                            </h3>
                        </div>
                        <p className="mt-5 text-[15px] leading-relaxed text-white/90 sm:text-base">
                            We aim to achieve excellence and perfection by manufacturing superior
                            quality valves at affordable prices and improve quality on a continuous
                            basis by implementing innovation in designs and manufacturing techniques.
                        </p>
                    </div>
                </div>

                {/* Service strip */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">

                    <div className="flex items-start gap-3 rounded-xl border border-white/25 bg-white/10 p-5 backdrop-blur-sm">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                            <Clock className="h-5 w-5" />
                        </span>
                        <div>
                            <p className="text-sm font-bold text-white">On-Time Delivery</p>
                            <p className="mt-1 text-sm leading-relaxed text-white/85">
                                Our on-time delivery schedule ensures a smooth and hassle-free
                                experience of doing business with us.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl border border-white/25 bg-white/10 p-5 backdrop-blur-sm">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                            <MessageSquare className="h-5 w-5" />
                        </span>
                        <div>
                            <p className="text-sm font-bold text-white">Under 24 Hours Response</p>
                            <p className="mt-1 text-sm leading-relaxed text-white/85">
                                Less than 24 hours response time to customer queries.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}