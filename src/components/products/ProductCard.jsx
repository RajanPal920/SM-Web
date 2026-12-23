import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ProductCard({ product, index }) {
    return (
        <article className="group flex flex-col overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/30 hover:shadow-xl animate-industryFade motion-reduce:animate-none">
            {/* Image */}
            <div className="relative h-48 overflow-hidden sm:h-52">
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/45 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-red shadow-sm">
                    {product.categoryLabel}
                </span>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-brand-dark">
                    {product.name}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-brand-dark/65">
                    {product.shortDescription}
                </p>
                <Link
                    to={`/products/${product.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-red no-underline transition-all duration-300 hover:gap-3"
                >
                    View Details
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
            </div>

            {/* Red top accent on hover */}
            <span className="absolute left-0 top-0 h-[3px] w-0 bg-brand-red transition-all duration-500 group-hover:w-full" />
        </article>
    );
}