import { Link } from "react-router-dom";
import { ArrowRight, ImageOff } from "lucide-react";
import { allMaterials } from "../../data/productNavigation";

function MaterialCard({ material }) {
    return (
        <Link
            to={`/materials/${material.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-[#C41620] bg-[#C41620] shadow-md no-underline transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
            {/* Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5]">
                {material.image ? (
                    <img
                        src={material.image}
                        alt={material.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#222222]/40">
                        <ImageOff className="h-8 w-8" />
                        <span className="text-xs font-semibold uppercase tracking-wider">
                            Image Coming Soon
                        </span>
                    </div>
                )}
            </div>

            {/* Content on Brand Red */}
            <div className="flex flex-1 flex-col p-5 text-white">
                <span className="inline-block w-fit rounded bg-[#222222] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    Material {material.number}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-extrabold tracking-tight text-white">
                    {material.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/90">
                    {material.shortDescription}
                </p>
                <div className="mt-4 border-t border-white/20 pt-3.5">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-white transition-opacity group-hover:opacity-85">
                        Explore Material
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                </div>
            </div>
        </Link>
    );
}

export default function MaterialsGrid() {
    return (
        <section id="materials-grid" className="w-full bg-white py-16 sm:py-20 lg:py-24">
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                {/* Header */}
                <div className="mb-10 flex flex-col gap-5 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C41620]">
                            <span className="block h-[2px] w-7 bg-[#C41620]" />
                            Materials
                        </span>
                        <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#222222] sm:text-4xl lg:text-5xl">
                            Materials We <span className="text-[#C41620]">Supply</span>
                        </h2>
                    </div>

                    <p className="max-w-md text-base leading-relaxed text-[#222222]/65 sm:text-lg">
                        Click a material to explore its full range — pipes, tubes, rods,
                        sheets, plates, wires, angles, coils and strips.
                    </p>
                </div>

                {/* Clean 3-column Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {allMaterials.map((material) => (
                        <MaterialCard key={material.slug} material={material} />
                    ))}
                </div>
            </div>
        </section>
    );
}
