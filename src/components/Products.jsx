import { ArrowUpRight, ArrowRight } from "lucide-react";

// Descriptions are intentionally factual and generic.
// Claims are limited to what the old SM Metal Impex source supports:
// ISO 9001:2015 certification, I.S / AGMA / DIN standards, third-party inspection.
const products = [
    {
        number: "01",
        title: "Rod & Bar",
        image: "/images/products/rod-bar.jpg",
        description:
            "Stainless steel round bars and rods for industrial machining, fasteners and fabrication.",
    },
    {
        number: "02",
        title: "Buttweld Fittings",
        image: "/images/products/buttweld-fittings.jpg",
        description:
            "Industrial elbows, tees and reducers manufactured to I.S, AGMA and DIN standards.",
    },
    {
        number: "03",
        title: "Pipes",
        image: "/images/products/pipes.jpg",
        description:
            "Stainless steel seamless and welded pipes for process and structural applications.",
    },
    {
        number: "04",
        title: "Wire",
        image: "/images/products/wire.jpg",
        description:
            "Stainless steel industrial wire supplied in coils for manufacturing and fabrication.",
    },
    {
        number: "05",
        title: "Sheet & Plate",
        image: "/images/products/sheet-plate.jpg",
        description:
            "Stainless steel sheets and plates with consistent finish for industrial use.",
    },
    {
        number: "06",
        title: "Flanges",
        image: "/images/products/flanges.jpg",
        description:
            "Industrial pipe connection flanges available with third-party inspection.",
    },
];

function ProductCard({ product }) {
    return (
        <article className="group relative flex flex-col overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/30 hover:shadow-xl">
            {/* Image */}
            <div className="relative h-52 overflow-hidden sm:h-48 lg:h-52">
                <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                {/* Subtle bottom shade so the number badge stays legible */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent opacity-70" />

                {/* Number badge */}
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-md bg-brand-dark/90 font-display text-sm font-extrabold text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-brand-red">
                    {product.number}
                </span>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-dark">
                    {product.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-brand-dark/65">
                    {product.description}
                </p>

                {/* View Details */}
                <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-red no-underline transition-all duration-300 hover:gap-3"
                >
                    View Details
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
            </div>

            {/* Thin red top accent that appears on hover */}
            <span className="absolute left-0 top-0 h-[3px] w-0 bg-brand-red transition-all duration-500 group-hover:w-full" />
        </article>
    );
}

export default function Products() {
    return (
        <section id="products" className="w-full bg-white py-16 sm:py-20 lg:py-24">
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                {/* Header */}
                <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                            <span className="block h-[2px] w-7 bg-brand-red" />
                            Our Products
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                            Explore <span className="text-red-600">Our Product</span> Range
                        </h2>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-dark/65 sm:text-lg">
                            An ISO 9001:2015 certified range of stainless steel and industrial metal
                            products — manufactured to I.S, AGMA and DIN standards.
                        </p>
                    </div>

                    <a
                        href="#contact"
                        className="group inline-flex shrink-0 items-center gap-2 self-start rounded-md border-2 border-brand-dark/10 px-6 py-3.5 text-sm font-bold text-brand-dark no-underline transition-all duration-300 hover:border-brand-red hover:bg-brand-red hover:text-white lg:self-end"
                    >
                        View All Products
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                </div>

                {/* Grid: 1 col mobile, 2 col tablet, 3 col desktop */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                    {products.map((product) => (
                        <ProductCard key={product.number} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}