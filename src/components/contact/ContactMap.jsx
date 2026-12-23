import { MapPin } from "lucide-react";

// Google Maps embed URL is exactly as supplied by SM Metal Impex.
// Do not replace with an unrelated location.

const MAP_EMBED_URL =
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15093.902894402643!2d72.8280667!3d18.9545865!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x6fbb461783e0b7f1!2sS+M+Metal+Impex!5e0!3m2!1sen!2sin!4v1565855679870!5m2!1sen!2sin";

export default function ContactMap() {
    return (
        <section
            id="contact-map"
            className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

                {/* Header */}
                <div className="mb-10 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                            <span className="block h-[2px] w-7 bg-brand-red" />
                            Location
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                            Find Us on <span className="text-brand-red">the Map</span>
                        </h2>
                    </div>

                    <p className="max-w-md text-base leading-relaxed text-brand-dark/65 sm:text-lg">
                        Locate SM Metal Impex on the map — our team is ready to assist you
                        with product enquiries and quotations.
                    </p>
                </div>

                {/* Map container with red offset frame */}
                <div className="relative">
                    {/* Red offset frame (desktop) */}
                    <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl bg-brand-red lg:block" />

                    {/* Map */}
                    <div className="relative overflow-hidden rounded-2xl border border-black/5 shadow-xl">
                        <iframe
                            src={MAP_EMBED_URL}
                            title="SM Metal Impex location on Google Maps"
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                            className="h-[360px] w-full sm:h-[420px] lg:h-[520px]"
                        />
                    </div>

                    {/* Floating location badge */}
                    <div className="absolute bottom-5 left-5 hidden items-center gap-3 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:flex">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-red text-white">
                            <MapPin className="h-5 w-5" />
                        </span>
                        <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
                                SM Metal Impex
                            </p>
                            <p className="text-sm font-bold text-brand-dark">
                                Kalamboli, Raigad
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}