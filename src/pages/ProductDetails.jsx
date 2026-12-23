import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone, CheckCircle2, Layers } from "lucide-react";
import { products } from "../data/products";
import NotFound from "./NotFound";

export default function ProductDetails() {
    const { slug } = useParams();
    const product = products.find((p) => p.slug === slug);

    // Unknown slug → show 404
    if (!product) {
        return <NotFound />;
    }

    // Related products — first from same category, then fill with other products up to 4
    const sameCategory = products.filter(
        (p) => p.category === product.category && p.slug !== product.slug
    );
    const otherProducts = products.filter(
        (p) => p.category !== product.category && p.slug !== product.slug
    );
    const related = [...sameCategory, ...otherProducts].slice(0, 4);

    return (
        <>
            {/* ============ HERO — RED BG ============ */}
            <section className="relative w-full overflow-hidden bg-brand-red">
                {/* Soft radial highlights */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl"
                />
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-40 right-1/4 h-[520px] w-[520px] rounded-full bg-black/10 blur-3xl"
                />

                {/* Diagonal lines pattern */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.06]"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(45deg, #ffffff 0 1px, transparent 1px 22px)",
                    }}
                />

                <div className="relative mx-auto w-full max-w-[1500px] px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-16">
                    {/* Breadcrumb */}
                    <nav
                        className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white/60"
                        aria-label="Breadcrumb"
                    >
                        <Link to="/" className="text-white/70 no-underline hover:text-white">
                            Home
                        </Link>
                        <span>/</span>
                        <Link to="/products" className="text-white/70 no-underline hover:text-white">
                            Products
                        </Link>
                        <span>/</span>
                        <span className="text-white">{product.name}</span>
                    </nav>

                    <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                        {/* Left: text */}
                        <div className="lg:col-span-6">
                            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                                <span className="block h-[2px] w-7 bg-white" />
                                {product.categoryLabel}
                            </span>

                            <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
                                <span className="text-black">{product.name}</span>
                            </h1>

                            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                                {product.shortDescription}
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <a
                                    href={`mailto:sales@smmetalimpex.in?subject=${encodeURIComponent(
                                        `Quotation Request — ${product.name} — SM Metal Impex`
                                    )}`}
                                    className="group inline-flex items-center gap-2 rounded-md bg-white px-7 py-3.5 text-base font-bold text-brand-red no-underline shadow-lg shadow-black/15 transition-all duration-300 hover:bg-brand-light hover:shadow-black/25 active:scale-[0.97]"
                                >
                                    Request a Quote
                                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>

                                <Link
                                    to="/products"
                                    className="group inline-flex items-center gap-2 rounded-md border-2 border-white/70 bg-transparent px-7 py-3.5 text-base font-bold text-white no-underline transition-all duration-300 hover:bg-white hover:text-brand-red"
                                >
                                    <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                                    All Products
                                </Link>
                            </div>
                        </div>

                        {/* Right: image with dark offset frame */}
                        <div className="relative lg:col-span-6">
                            {/* Dark offset frame */}
                            <div className="absolute -bottom-5 -right-5 hidden h-full w-full rounded-2xl bg-brand-dark/50 lg:block" />

                            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="eager"
                                    onError={(e) => {
                                        e.currentTarget.src = "/images/products/pipes.jpg";
                                    }}
                                    className="h-[300px] w-full object-cover sm:h-[400px] lg:h-[480px]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ OVERVIEW ============ */}
            {product.overview && (
                <section className="w-full bg-white py-16 sm:py-20">
                    <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                            <div className="lg:col-span-7">
                                <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                                    <span className="block h-[2px] w-7 bg-brand-red" />
                                    Overview
                                </span>
                                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-brand-dark sm:text-4xl">
                                    About {product.name}
                                </h2>
                                <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-dark/70 sm:text-lg">
                                    {product.overview}
                                </p>
                            </div>
                            <div className="lg:col-span-5">
                                {product.standards && (
                                    <div className="rounded-2xl border-l-4 border-brand-red bg-brand-light p-6 sm:p-8">
                                        <p className="text-xs font-bold uppercase tracking-wider text-brand-red">
                                            Standards
                                        </p>
                                        <p className="mt-2 font-display text-xl font-extrabold text-brand-dark">
                                            {product.standards}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* ============ SPECIFICATIONS ============ */}
            {product.specifications?.length > 0 && (
                <section className="w-full bg-brand-light py-16 sm:py-20">
                    <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                        <div className="mb-10 max-w-2xl">
                            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                                <span className="block h-[2px] w-7 bg-brand-red" />
                                Specifications
                            </span>
                            <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-brand-dark sm:text-3xl">
                                {product.name} — Key Details
                            </h2>
                        </div>

                        <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
                            <table className="w-full">
                                <tbody className="divide-y divide-black/5">
                                    {product.specifications.map((spec) => (
                                        <tr key={spec.label}>
                                            <th className="w-1/3 bg-brand-light/60 px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-brand-dark/60 sm:px-8">
                                                {spec.label}
                                            </th>
                                            <td className="px-5 py-4 text-sm font-semibold text-brand-dark sm:px-8 sm:text-base">
                                                {spec.value}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>
            )}

            {/* ============ GRADES + TYPES ============ */}
            {(product.grades?.length > 0 || product.types?.length > 0) && (
                <section className="w-full bg-white py-16 sm:py-20">
                    <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                            {/* Grades */}
                            {product.grades?.length > 0 && (
                                <div className="lg:col-span-6">
                                    <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                                        <span className="block h-[2px] w-7 bg-brand-red" />
                                        Available Grades
                                    </span>
                                    <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-brand-dark sm:text-3xl">
                                        Grades &amp; Materials
                                    </h2>
                                    <div className="mt-6 flex flex-wrap gap-2.5">
                                        {product.grades.map((g) => (
                                            <span
                                                key={g}
                                                className="rounded-md border-2 border-brand-red bg-brand-red px-4 py-1.5 font-display text-sm font-extrabold text-white"
                                            >
                                                {g}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Types */}
                            {product.types?.length > 0 && (
                                <div className="lg:col-span-6">
                                    <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                                        <span className="block h-[2px] w-7 bg-brand-red" />
                                        Types &amp; Variations
                                    </span>
                                    <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-brand-dark sm:text-3xl">
                                        Available Types
                                    </h2>
                                    <div className="mt-6 flex flex-wrap gap-2.5">
                                        {product.types.map((t) => (
                                            <span
                                                key={t}
                                                className="inline-flex items-center gap-2 rounded-md border border-black/10 bg-brand-light px-4 py-2 text-sm font-semibold text-brand-dark"
                                            >
                                                <Layers className="h-4 w-4 text-brand-red" />
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {/* ============ APPLICATIONS + INDUSTRIES ============ */}
            {(product.applications?.length > 0 || product.industries?.length > 0) && (
                <section className="w-full bg-brand-dark py-16 sm:py-20">
                    <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                            {product.applications?.length > 0 && (
                                <div className="lg:col-span-6">
                                    <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                                        <span className="block h-[2px] w-7 bg-brand-red" />
                                        Applications
                                    </span>
                                    <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                                        Where {product.name} Is Used
                                    </h2>
                                    <ul className="mt-6 space-y-3">
                                        {product.applications.map((app) => (
                                            <li key={app} className="flex items-start gap-3">
                                                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                                                <span className="text-base font-semibold text-white/90">
                                                    {app}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {product.industries?.length > 0 && (
                                <div className="lg:col-span-6">
                                    <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                                        <span className="block h-[2px] w-7 bg-brand-red" />
                                        Industries We Serve
                                    </span>
                                    <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                                        Serving These Sectors
                                    </h2>
                                    <div className="mt-6 flex flex-wrap gap-2.5">
                                        {product.industries.map((ind) => (
                                            <span
                                                key={ind}
                                                className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-bold text-white backdrop-blur-sm"
                                            >
                                                {ind}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            )}

            {/* ============ RELATED PRODUCTS — ALWAYS UP TO 4 ============ */}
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
                                        <h3 className="font-display text-base font-extrabold text-brand-dark">
                                            {p.name}
                                        </h3>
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
                        href={`mailto:sales@smmetalimpex.in?subject=${encodeURIComponent(
                            `Quotation Request — ${product.name} — SM Metal Impex`
                        )}`}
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