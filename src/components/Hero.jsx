import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Phone } from "lucide-react";

const slides = [
    {
        image: "/images/banners/hero-pipes.jpg",
        eyebrow: "Industrial Manufacturing · Global Export",
        title: "Precision Pipes\nFor Global Industry",
        description:
            "SM Metal Impex supplies stainless steel, carbon steel and alloy pipes and tubes — engineered for demanding process and structural applications worldwide.",
        primary: "Explore Products",
        primaryHref: "#products",
        secondary: "Get a Quote",
        secondaryHref: "#quote",
    },
    {
        image: "/images/banners/hero-sheets.jpg",
        eyebrow: "ISO 9001:2015 Certified Company",
        title: "Premium Sheets & Plates.\nUncompromising Quality.",
        description:
            "Every sheet and plate is sourced and processed under a certified quality management system, so your specifications are met — consistently, on every order.",
        primary: "Our Materials",
        primaryHref: "#materials",
        secondary: "Contact Us",
        secondaryHref: "#contact",
    },
    {
        image: "/images/banners/hero-rods.jpg",
        eyebrow: "Rods · Bars · Wires · Coils",
        title: "A Complete Range\nOf Industrial Metals",
        description:
            "From stainless steel round bars and rods to industrial wire coils, SM Metal Impex delivers the full product range modern manufacturing depends on.",
        primary: "Explore Products",
        primaryHref: "#products",
        secondary: "Get a Quote",
        secondaryHref: "#quote",
    },
    {
        image: "/images/banners/hero-valves.jpg",
        eyebrow: "Flanges · Buttweld Fittings · Valves",
        title: "Your Partner In\nPipe Fittings & Flanges",
        description:
            "Robust logistics and a customer-first approach ensure reliable delivery of buttweld fittings, flanges and pipe components for buyers across continents.",
        primary: "About SM Metal Impex",
        primaryHref: "#about",
        secondary: "Contact Us",
        secondaryHref: "#contact",
    },
];

const SLIDE_DURATION = 6000;

export default function Hero() {
    const [index, setIndex] = useState(0);
    const timerRef = useRef(null);
    const [paused, setPaused] = useState(false);

    const goTo = (next) => {
        setIndex((prev) => (next + slides.length) % slides.length);
    };

    const next = () => goTo(index + 1);
    const prev = () => goTo(index - 1);

    useEffect(() => {
        if (paused) return;
        timerRef.current = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, SLIDE_DURATION);
        return () => clearInterval(timerRef.current);
    }, [paused]);

    const handleManual = (fn) => {
        fn();
        setPaused(true);
        setTimeout(() => setPaused(false), 50);
    };

    const current = slides[index];

    return (
        <section
            id="home"
            className="relative w-full overflow-hidden bg-brand-dark min-h-[560px] md:min-h-[600px] lg:min-h-[670px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-roledescription="carousel"
            aria-label="SM Metal Impex hero slider"
        >
            {slides.map((slide, i) => (
                <div
                    key={slide.title}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === index ? "opacity-100" : "opacity-0"
                        }`}
                    aria-hidden={i !== index}
                >
                    <img
                        src={slide.image}
                        alt={slide.title.replace("\n", " ")}
                        loading={i === 0 ? "eager" : "lazy"}
                        fetchPriority={i === 0 ? "high" : "low"}
                        className={`h-full w-full object-cover object-center ${i === index ? "animate-kenburns" : ""
                            }`}
                    />
                </div>
            ))}

            <div className="pointer-events-none absolute right-5 top-8 z-20 hidden select-none flex-col items-end sm:flex lg:right-10 lg:top-12">
                <span className="font-display text-5xl font-extrabold leading-none tracking-tight text-white/90 lg:text-6xl">
                    {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 h-[2px] w-10 bg-brand-red" />
                <span className="mt-1 text-xs font-semibold tracking-[0.2em] text-white/60">
                    / {String(slides.length).padStart(2, "0")}
                </span>
            </div>

            <div className="relative z-10 flex h-full min-h-[inherit] items-center">
                <div className="mx-auto w-full max-w-[1500px] px-5 pb-24 pt-16 sm:px-8 sm:pb-28 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-20">
                    <div
                        key={index}
                        className="max-w-2xl animate-heroText rounded-2xl border border-white/10 bg-black/15 p-6 shadow-2xl backdrop-blur-m sm:p-8 lg:p-10"
                    >
                        <div className="mb-4 flex items-center gap-3">
                            <span className="block h-[2px] w-6 bg-brand-red" />
                            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/80 sm:text-xs">
                                {current.eyebrow}
                            </span>
                        </div>

                        <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                            {current.title.split("\n").map((line, idx) => (
                                <span
                                    key={idx}
                                    className={`block ${idx === 1 ? "text-red-600" : "text-white"}`}
                                >
                                    {line}
                                </span>
                            ))}
                        </h1>

                        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
                            {current.description}
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                            <a
                                href={current.primaryHref}
                                className="group inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-3 text-sm font-bold text-white no-underline shadow-xl shadow-brand-red/25 transition-all duration-300 hover:bg-[#a5121a] hover:shadow-brand-red/40 active:scale-[0.97] sm:px-7 sm:py-3.5 sm:text-base"
                            >
                                {current.primary}
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" />
                            </a>

                            <a
                                href={current.secondaryHref}
                                className="group inline-flex items-center gap-2 rounded-md border-2 border-white/70 bg-white/5 px-6 py-3 text-sm font-bold text-white no-underline backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-brand-dark active:scale-[0.97] sm:px-7 sm:py-3.5 sm:text-base"
                            >
                                {current.secondary}
                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 z-20">
                <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 pb-5 sm:px-8 sm:pb-6 lg:px-10">
                    <div className="flex items-center gap-2.5">
                        {slides.map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                aria-label={`Go to slide ${i + 1}`}
                                onClick={() => handleManual(() => goTo(i))}
                                className={`h-1.5 rounded-full transition-all duration-300 ${i === index
                                    ? "w-9 bg-brand-red"
                                    : "w-3 bg-white/50 hover:bg-white/80"
                                    }`}
                            />
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70 lg:flex">
                            <Phone className="h-3.5 w-3.5 text-brand-red" />
                            ISO 9001:2015 Certified
                        </span>
                        <button
                            type="button"
                            aria-label="Previous slide"
                            onClick={() => handleManual(prev)}
                            className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:border-brand-red hover:bg-brand-red sm:h-11 sm:w-11"
                        >
                            <ChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
                        </button>
                        <button
                            type="button"
                            aria-label="Next slide"
                            onClick={() => handleManual(next)}
                            className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 hover:border-brand-red hover:bg-brand-red sm:h-11 sm:w-11"
                        >
                            <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}