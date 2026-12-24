import { Link } from "react-router-dom";
import { ArrowRight, ImageOff } from "lucide-react";

export default function ProductCard({ product }) {
    return (
        <article className="group relative flex flex-col overflow-hidden rounded-xl border border-[#C41620] bg-[#C41620] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            {/* Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5]">
                {product.image ? (
                    <img
                        src={product.image}
                        alt={product.name}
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
                    {product.categoryLabel}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-extrabold tracking-tight text-white">
                    {product.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-white/90">
                    {product.shortDescription}
                </p>
                <div className="mt-4 border-t border-white/20 pt-3.5">
                    <Link
                        to={`/products/${product.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-bold text-white no-underline transition-opacity hover:opacity-85"
                    >
                        Explore Materials
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </article>
    );
}
