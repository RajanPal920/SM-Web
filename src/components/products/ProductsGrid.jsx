import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { products, categories } from "../../data/products";
import ProductCard from "./ProductCard";

export default function ProductsGrid() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [query, setQuery] = useState("");

    const filtered = useMemo(() => {
        return products.filter((p) => {
            const matchCat =
                activeCategory === "all" || p.category === activeCategory;
            const matchQuery =
                query.trim() === "" ||
                p.name.toLowerCase().includes(query.trim().toLowerCase()) ||
                p.shortDescription.toLowerCase().includes(query.trim().toLowerCase());
            return matchCat && matchQuery;
        });
    }, [activeCategory, query]);

    return (
        <section id="product-listing" className="w-full bg-white py-16 sm:py-20 lg:py-24">
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">

                {/* Section header */}
                <div className="mb-10 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                            <span className="block h-[2px] w-7 bg-brand-red" />
                            Product Catalogue
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                            Explore Our Product Range
                        </h2>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-dark/65 sm:text-lg">
                            A complete range of pipes, tubes, sheets, plates, rods, bars, wire,
                            fittings, flanges, valves, angles, channels and fasteners.
                        </p>
                    </div>

                    {/* Search field */}
                    <div className="relative w-full max-w-xs lg:self-end">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-dark/40" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search products..."
                            className="w-full rounded-md border border-black/10 bg-white py-3 pl-10 pr-4 text-sm font-medium text-brand-dark placeholder:text-brand-dark/40 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                        />
                    </div>
                </div>

                {/* Category filter chips */}
                <div className="mb-10 flex flex-wrap gap-2">
                    {categories.map((cat) => {
                        const active = activeCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setActiveCategory(cat.id)}
                                className={`rounded-full border px-4 py-2 text-sm font-bold transition-all duration-300 ${active
                                        ? "border-brand-red bg-brand-red text-white shadow-lg shadow-brand-red/25"
                                        : "border-black/10 bg-white text-brand-dark/70 hover:border-brand-red/40 hover:text-brand-red"
                                    }`}
                            >
                                {cat.label}
                            </button>
                        );
                    })}
                </div>

                {/* Grid */}
                {filtered.length === 0 ? (
                    <p className="rounded-xl border border-black/5 bg-brand-light p-10 text-center text-base font-semibold text-brand-dark/60">
                        No products match your search.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filtered.map((product, i) => (
                            <ProductCard key={product.slug} product={product} index={i} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}