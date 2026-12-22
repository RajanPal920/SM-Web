// SM Metal Impex — Marquee band
// All items below are taken directly from the old SM Metal Impex website source.
// No claims or products have been invented.

const marqueeItems = [
    "ISO 9001:2015 Certified Company",
    "S.S. Pipes",
    "S.S. Sheets",
    "S.S. Rod & Bar",
    "M.S. Buttweld Fittings",
    "Copper Fittings",
    "S.S. Hose",
    "Perforated Sheets",
    "Wire Mesh",
    "Strips & Wire",
    "I.S · AGMA · DIN Standards",
    "Third Party Inspection",
    "Complete Customer Satisfaction",
];

function MarqueeItem({ text }) {
    return (
        <span className="flex shrink-0 items-center">
            <span className="whitespace-nowrap px-6 text-sm font-bold uppercase tracking-[0.16em] text-white sm:px-8 sm:text-base lg:px-10 lg:text-lg">
                {text}
            </span>
            {/* White diamond separator — visible against the red band */}
            <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 rotate-45 bg-white/80 sm:h-2.5 sm:w-2.5"
            />
        </span>
    );
}

export default function Marquee() {
    // Duplicate the list so the -50% translate loops seamlessly.
    const items = [...marqueeItems, ...marqueeItems];

    return (
        <section
            aria-label="SM Metal Impex product and certification highlights"
            className="relative w-full overflow-hidden border-y border-white/15 bg-brand-red py-5 sm:py-6"
        >
            {/* Left / right fade edges — match the red band */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-brand-red to-transparent sm:w-24" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-brand-red to-transparent sm:w-24" />

            {/* Track: pauses on hover, respects reduced motion */}
            <div className="group flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
                {items.map((item, i) => (
                    <MarqueeItem key={`${item}-${i}`} text={item} />
                ))}
            </div>
        </section>
    );
}