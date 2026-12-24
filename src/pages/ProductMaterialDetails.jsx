import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Layers, Phone } from "lucide-react";
import { products } from "../data/products";
import {
    resolveMaterialFromParam,
    getGradesForProductMaterial,
    getSeoSlug,
    productMaterialMap,
    getProductMaterialImage,
} from "../data/productNavigation";
import NotFound from "./NotFound";
import CTA from "../components/CTA";

export default function ProductMaterialDetails() {
    const { productSlug, materialSlug } = useParams();
    const product = products.find((p) => p.slug === productSlug);
    const material = product ? resolveMaterialFromParam(productSlug, materialSlug) : null;

    useEffect(() => {
        if (product && material) {
            document.title = `${material.name} ${product.name} | SM Metal Impex`;
        }
    }, [product, material]);

    if (!product || !material) {
        return <NotFound />;
    }

    const availableGrades = getGradesForProductMaterial(product.slug, material.slug);
    const combinedTitle = `${material.name} ${product.name}`;

    return (
        <>
            {/* ============ HERO — RED BG ============ */}
            <section className="relative w-full overflow-hidden bg-brand-red">
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl"
                />
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-40 right-1/4 h-[520px] w-[520px] rounded-full bg-black/10 blur-3xl"
                />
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
                        className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white/70"
                        aria-label="Breadcrumb"
                    >
                        <Link to="/" className="text-white/75 no-underline hover:text-white">
                            Home
                        </Link>
                        <span>/</span>
                        <Link to="/products" className="text-white/75 no-underline hover:text-white">
                            Products
                        </Link>
                        <span>/</span>
                        <Link
                            to={`/products/${product.slug}/materials`}
                            className="text-white/75 no-underline hover:text-white"
                        >
                            {product.name}
                        </Link>
                        <span>/</span>
                        <span className="text-white">{material.name}</span>
                    </nav>

                    <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-6">
                            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                                <span className="block h-[2px] w-7 bg-white" />
                                {product.categoryLabel} · {material.name}
                            </span>

                            <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                                <span className="text-black">{material.name}</span>{" "}
                                <span className="text-white">{product.name}</span>
                            </h1>

                            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                                {material.shortDescription}
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <a
                                    href={`mailto:sales@smmetalimpex.in?subject=${encodeURIComponent(
                                        `Quotation Request — ${combinedTitle} — SM Metal Impex`
                                    )}`}
                                    className="group inline-flex items-center gap-2 rounded-md bg-white px-7 py-3.5 text-base font-bold text-brand-red no-underline shadow-lg shadow-black/15 transition-all duration-300 hover:bg-brand-light active:scale-[0.97]"
                                >
                                    Request a Quote
                                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>

                                <Link
                                    to={`/products/${product.slug}/materials`}
                                    className="group inline-flex items-center gap-2 rounded-md border-2 border-white/70 bg-transparent px-7 py-3.5 text-base font-bold text-white no-underline transition-all duration-300 hover:bg-white hover:text-brand-red"
                                >
                                    <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                                    All {product.name} Materials
                                </Link>
                            </div>
                        </div>

                        <div className="relative lg:col-span-6">
                            <div className="absolute -bottom-5 -right-5 hidden h-full w-full rounded-2xl bg-brand-dark/50 lg:block" />
                            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                <img
                                    src={getProductMaterialImage(product, material)}
                                    alt={combinedTitle}
                                    loading="eager"
                                    onError={(e) => {
                                        e.currentTarget.src = "/images/products/pipes.jpg";
                                    }}
                                    className="h-[280px] w-full object-cover sm:h-[380px] lg:h-[440px]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ OVERVIEW & MATERIAL CHARACTERISTICS ============ */}
            <section className="w-full bg-white py-16 sm:py-20">
                <div className="mx-auto grid w-full max-w-[1500px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
                    <div className="lg:col-span-7">
                        <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                            <span className="block h-[2px] w-7 bg-brand-red" />
                            Product & Material Overview
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                            {combinedTitle}
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-brand-dark/75 sm:text-lg">
                            {product.overview}
                        </p>
                        <p className="mt-4 text-base leading-relaxed text-brand-dark/70">
                            {material.overview}
                        </p>

                        <div className="mt-8 grid gap-3 sm:grid-cols-2">
                            {material.characteristics.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3 rounded-xl border border-black/5 bg-brand-light p-4"
                                >
                                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                                    <span className="text-sm font-semibold text-brand-dark">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Specifications Card */}
                    <div className="lg:col-span-5">
                        <div className="rounded-2xl border border-black/5 bg-brand-light p-6 sm:p-8">
                            <h3 className="font-display text-xl font-extrabold text-brand-dark">
                                Product Information
                            </h3>
                            <p className="mt-1 text-sm text-brand-dark/60">
                                Verified specifications for {combinedTitle}
                            </p>

                            <dl className="mt-6 divide-y divide-black/10">
                                {product.specifications.map((spec) => (
                                    <div key={spec.label} className="py-3.5">
                                        <dt className="text-xs font-bold uppercase tracking-wider text-brand-red">
                                            {spec.label}
                                        </dt>
                                        <dd className="mt-1 text-sm font-semibold text-brand-dark">
                                            {spec.value}
                                        </dd>
                                    </div>
                                ))}
                                <div className="py-3.5">
                                    <dt className="text-xs font-bold uppercase tracking-wider text-brand-red">
                                        Available Types
                                    </dt>
                                    <dd className="mt-2 flex flex-wrap gap-2">
                                        {product.types.map((t) => (
                                            <span
                                                key={t}
                                                className="rounded-md bg-white px-2.5 py-1 text-xs font-bold text-brand-dark shadow-sm"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ AVAILABLE GRADES ============ */}
            <section className="w-full bg-brand-light py-16 sm:py-20">
                <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                    <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                                <Layers className="h-4 w-4" />
                                Step 03 · Grade Selection
                            </span>
                            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                                Available Grades for {combinedTitle}
                            </h2>
                        </div>
                    </div>

                    {availableGrades.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {availableGrades.map((grade) => (
                                <Link
                                    key={grade.slug}
                                    to={`/products/${product.slug}/${getSeoSlug(product.slug, material.slug)}/${grade.slug}`}
                                    className="group flex flex-col justify-between rounded-xl border border-[#C41620] bg-[#C41620] p-6 text-white shadow-md no-underline transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div>
                                        <span className="inline-block rounded bg-[#222222] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                                            {material.name}
                                        </span>
                                        <h3 className="mt-3 font-display text-2xl font-extrabold text-white">
                                            {grade.name}
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-white/90">
                                            {grade.overview}
                                        </p>
                                    </div>
                                    <span className="mt-5 inline-flex items-center gap-2 border-t border-white/20 pt-3.5 text-sm font-bold uppercase tracking-wider text-white">
                                        View Grade Details
                                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-black/5 bg-white p-8 shadow-sm">
                            <h3 className="font-display text-xl font-extrabold text-brand-dark">
                                Custom & Standard {material.name} Grades Available
                            </h3>
                            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-brand-dark/70">
                                We supply {combinedTitle} in standard international grades tailored to your project specifications. Contact our sales team to confirm exact grade availability, dimensions, and test certificates.
                            </p>
                            <a
                                href={`mailto:sales@smmetalimpex.in?subject=${encodeURIComponent(
                                    `Grade Enquiry — ${combinedTitle} — SM Metal Impex`
                                )}`}
                                className="mt-5 inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-3 text-sm font-bold text-white no-underline transition-colors hover:bg-brand-dark"
                            >
                                Enquire for {material.name} Grades
                                <ArrowUpRight className="h-4 w-4" />
                            </a>
                        </div>
                    )}
                </div>
            </section>

            {/* ============ APPLICATIONS & ENQUIRY ============ */}
            <section className="w-full bg-white py-16 sm:py-20">
                <div className="mx-auto grid w-full max-w-[1500px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
                    <div className="lg:col-span-7">
                        <h2 className="font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
                            Industrial Applications
                        </h2>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            {product.applications.map((app) => (
                                <div
                                    key={app}
                                    className="flex items-center gap-3 rounded-xl border border-black/5 bg-brand-light p-4"
                                >
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-red" />
                                    <span className="text-sm font-semibold text-brand-dark">{app}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="rounded-2xl bg-brand-dark p-8 text-white">
                            <h3 className="font-display text-2xl font-extrabold">
                                Need {combinedTitle}?
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-white/75">
                                Share your required grade, dimensions, and quantity for a prompt quotation from SM Metal Impex.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <a
                                    href={`mailto:sales@smmetalimpex.in?subject=${encodeURIComponent(
                                        `Quotation Request — ${combinedTitle} — SM Metal Impex`
                                    )}`}
                                    className="inline-flex items-center gap-2 rounded-md bg-brand-red px-5 py-3 text-sm font-bold text-white no-underline transition-colors hover:bg-white hover:text-brand-red"
                                >
                                    Request a Quote
                                    <ArrowUpRight className="h-4 w-4" />
                                </a>
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-bold text-white no-underline transition-colors hover:bg-white hover:text-brand-dark"
                                >
                                    <Phone className="h-4 w-4" />
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ RELATED PRODUCTS ============ */}
            <section className="w-full bg-brand-light py-16 sm:py-20">
                <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                    <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                                <span className="block h-[2px] w-7 bg-brand-red" />
                                Explore More
                            </span>
                            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
                                Related Products
                            </h2>
                        </div>
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-red no-underline hover:underline"
                        >
                            View All Products
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {products
                            .filter((p) => p.slug !== product.slug)
                            .slice(0, 4)
                            .map((rp) => {
                                const hasMaterial = productMaterialMap[rp.slug]?.materials.includes(material.slug);
                                const targetUrl = hasMaterial
                                    ? `/products/${rp.slug}/${getSeoSlug(rp.slug, material.slug)}`
                                    : `/products/${rp.slug}/materials`;
                                return (
                                    <article
                                        key={rp.slug}
                                        className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#C41620] bg-[#C41620] text-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
                                    >
                                        <div className="relative h-48 overflow-hidden bg-[#F5F5F5]">
                                            <img
                                                src={rp.image}
                                                alt={rp.name}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                            />
                                            <span className="absolute left-3 top-3 rounded-full bg-[#222222] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                                                {rp.categoryLabel}
                                            </span>
                                        </div>
                                        <div className="flex flex-1 flex-col p-5">
                                            <h3 className="font-display text-lg font-extrabold text-white">
                                                {hasMaterial ? `${material.name} ${rp.name}` : rp.name}
                                            </h3>
                                            <p className="mt-2 flex-1 text-sm leading-relaxed text-white/90">
                                                {rp.shortDescription}
                                            </p>
                                            <Link
                                                to={targetUrl}
                                                className="mt-4 inline-flex items-center gap-2 border-t border-white/20 pt-3 text-xs font-bold uppercase tracking-wider text-white no-underline transition-all duration-300 hover:gap-3"
                                            >
                                                View Details
                                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                                            </Link>
                                        </div>
                                    </article>
                                );
                            })}
                    </div>
                </div>
            </section>

            <CTA />
        </>
    );
}
