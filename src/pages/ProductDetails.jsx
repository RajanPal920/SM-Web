import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { products } from "../data/products";
import NotFound from "./NotFound";

export default function ProductDetails() {
    const { slug } = useParams();
    const product = products.find((p) => p.slug === slug);

    // Unknown slug → show 404
    if (!product) {
        return <NotFound />;
    }

    // Related products (same category, excluding current)
    const related = products
        .filter((p) => p.category === product.category && p.slug !== product.slug)
        .slice(0, 4);

    return (
        <>
            {/* ============ HERO ============ */}
            <section className="relative w-full overflow-hidden bg-brand-light">
                <span className="absolute left-0 top-0 h-1 w-full bg-brand-red" />

                <div className="mx-auto w-full max-w-[1500px] px-5 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
                    {/* Breadcrumb */}
                    <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold text-brand-dark/55" aria-label="Breadcrumb">
                        <Link to="/" className="text-brand-dark/70 no-underline hover:text-brand-red">Home</Link>
                        <span>/</span>
                        <Link to="/products" className="text-brand-dark/70 no-underline hover:text-brand-red">Products</Link>
                        <span>/</span>
                        <span className="text-brand-dark">{product.name}</span>
                    </nav>

                    <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                        {/* Left: text */}
                        <div className="lg:col-span-6">
                            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                                <span className="block h-[2px] w-7 bg-brand-red" />
                                {product.categoryLabel}
                            </span>

                            <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-brand-dark sm:text-4xl lg:text-5xl">
                                {product.name}
                            </h1>

                            <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-dark/70 sm:text-lg">
                                {product.shortDescription}
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <a
                                    href="mailto:sales@smmetalimpex.in?subject=Quotation%20Request%20-%20SM%20Metal%20Impex"
                                    className="group inline-flex items-center gap-2 rounded-md bg-brand-red px-7 py-3.5 text-base font-bold text-white no-underline shadow-lg shadow-brand-red/20 transition-all duration-300 hover:bg-[#a5121a] hover:shadow-brand-red/40 active:scale-[0.97]"
                                >
                                    Request a Quote
                                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>

                                <Link
                                    to="/products"
                                    className="group inline-flex items-center gap-2 rounded-md border-2 border-brand-dark/15 px-7 py-3.5 text-base font-bold text-brand-dark no-underline transition-all duration-300 hover:border-brand-red hover:text-brand-red"
                                >
                                    <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                                    All Products
                                </Link>
                            </div>
                        </div>

                        {/* Right: image */}
                        <div className="lg:col-span-6">
                            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    onError={(e) => {
                                        e.currentTarget.src = "/images/products/pipes.jpg";
                                    }}
                                    className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[500px]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ RELATED PRODUCTS ============ */}
            {related.length > 0 && (
                <section className="w-full bg-white py-16 sm:py-20">
                    <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                            <span className="block h-[2px] w-7 bg-brand-red" />
                            Related Products
                        </span>
                        <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-brand-dark sm:text-3xl">
                            You May Also Need
                        </h2>

                        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {related.map((p) => (
                                <Link
                                    key={p.slug}
                                    to={`/products/${p.slug}`}
                                    className="group overflow-hidden rounded-xl border border-black/5 bg-white shadow-sm no-underline transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div className="relative h-40 overflow-hidden">
                                        <img
                                            src={p.image}
                                            alt={p.name}
                                            loading="lazy"
                                            onError={(e) => {
                                                e.currentTarget.src = "/images/products/pipes.jpg";
                                            }}
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-display text-base font-extrabold text-brand-dark">{p.name}</h3>
                                        <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red">
                                            View Details <ArrowRight className="h-3.5 w-3.5" />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ============ CTA ============ */}
            <section className="w-full bg-brand-dark py-12 sm:py-16">
                <div className="mx-auto flex w-full max-w-[1500px] flex-col items-start gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
                    <div>
                        <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                            Need a quote for <span className="text-brand-red">{product.name}</span>?
                        </h2>
                        <p className="mt-2 max-w-xl text-sm text-white/70 sm:text-base">
                            Share your requirement with our team — we&apos;ll get back to you promptly.
                        </p>
                    </div>
                    <a
                        href="mailto:sales@smmetalimpex.in?subject=Quotation%20Request%20-%20SM%20Metal%20Impex"
                        className="group inline-flex items-center gap-2 rounded-md bg-brand-red px-7 py-3.5 text-base font-bold text-white no-underline transition-all duration-300 hover:bg-[#a5121a]"
                    >
                        <Phone className="h-5 w-5" />
                        Request a Quote
                    </a>
                </div>
            </section>
        </>
    );
}