import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { materials } from "../../data/materials";

const delays = [
    "[animation-delay:0ms]",
    "[animation-delay:100ms]",
    "[animation-delay:200ms]",
    "[animation-delay:300ms]",
    "[animation-delay:400ms]",
];

function MaterialCard({ material, delay }) {
    return (
        <Link
            to={`/materials/${material.slug}`}
            className={`group relative overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm no-underline transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/30 hover:shadow-xl animate-industryFade motion-reduce:animate-none ${delay} ${material.featured ? "lg:col-span-12" : "lg:col-span-6"
                }`}
        >
            {material.featured ? (
                /* ============ FEATURED CARD — image left, text right ============ */
                <div className="grid items-center gap-6 p-5 sm:grid-cols-12 sm:p-6 lg:p-8">
                    {/* Image — aspect-video container, object-cover (no crop on 16:9 images) */}
                    <div className="relative order-1 overflow-hidden rounded-xl sm:col-span-6">
                        <div className="relative aspect-video w-full overflow-hidden bg-brand-light">
                            <img
                                src={material.image}
                                alt={material.name}
                                loading="lazy"
                                onError={(e) => {
                                    e.currentTarget.src = "/images/products/pipes.jpg";
                                }}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                        </div>

                        {/* Number badge */}
                        <span className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-md bg-brand-dark font-display text-xs font-extrabold text-white shadow-md transition-colors duration-300 group-hover:bg-brand-red">
                            {material.number}
                        </span>
                    </div>

                    {/* Text */}
                    <div className="order-2 sm:col-span-6">
                        <span className="inline-block rounded-full bg-brand-red/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-red">
                            Featured Material
                        </span>
                        <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-brand-dark sm:text-3xl">
                            {material.name}
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-brand-dark/65">
                            {material.description}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-red">
                            Explore Material
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                    </div>
                </div>
            ) : (
                /* ============ STANDARD CARD — image top, text below ============ */
                <>
                    {/* Image — aspect-[4/3] container, object-cover (matches typical product photos) */}
                    <div className="relative overflow-hidden bg-brand-light">
                        <div className="relative aspect-[4/3] w-full overflow-hidden">
                            <img
                                src={material.image}
                                alt={material.name}
                                loading="lazy"
                                onError={(e) => {
                                    e.currentTarget.src = "/images/products/pipes.jpg";
                                }}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                        </div>

                        {/* Number badge */}
                        <span className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-md bg-brand-dark font-display text-xs font-extrabold text-white shadow-md transition-colors duration-300 group-hover:bg-brand-red">
                            {material.number}
                        </span>
                    </div>

                    <div className="p-5 sm:p-6">
                        <h3 className="font-display text-lg font-extrabold tracking-tight text-brand-dark sm:text-xl">
                            {material.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-brand-dark/65">
                            {material.description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red">
                            Explore Material
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                    </div>

                    {/* Red top accent */}
                    <span className="absolute left-0 top-0 h-[3px] w-0 bg-brand-red transition-all duration-500 group-hover:w-full" />
                </>
            )}
        </Link>
    );
}

export default function MaterialsGrid() {
    const featured = materials.filter((m) => m.featured);
    const others = materials.filter((m) => !m.featured);

    return (
        <section id="materials-grid" className="w-full bg-white py-16 sm:py-20 lg:py-24">
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

                {/* Header */}
                <div className="mb-10 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                            <span className="block h-[2px] w-7 bg-brand-red" />
                            Materials
                        </span>
                        <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                            Materials We <span className="text-brand-red">Supply</span>
                        </h2>
                    </div>

                    <p className="max-w-md text-base leading-relaxed text-brand-dark/65 sm:text-lg">
                        Click a material to explore its full range — pipes, tubes, rods,
                        sheets, plates, wires, angles, coils and strips.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid gap-6 lg:grid-cols-12">
                    {featured.map((material, i) => (
                        <MaterialCard key={material.slug} material={material} delay={delays[i]} />
                    ))}
                    {others.map((material, i) => (
                        <MaterialCard
                            key={material.slug}
                            material={material}
                            delay={delays[i + featured.length]}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}