import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { products } from "../data/products";
import {
    resolveMaterialFromParam,
    getGradesForProductMaterial,
    getSeoSlug,
} from "../data/productNavigation";
import NotFound from "./NotFound";
import CTA from "../components/CTA";

export default function ProductGradeDetails() {
    const { productSlug, materialSlug, gradeSlug } = useParams();
    const product = products.find((p) => p.slug === productSlug);
    const material = product ? resolveMaterialFromParam(productSlug, materialSlug) : null;
    const availableGrades = material ? getGradesForProductMaterial(productSlug, material.slug) : [];
    const grade = availableGrades.find((g) => g.slug === gradeSlug);

    if (!product || !material || !grade) {
        return <NotFound />;
    }

    const relatedGrades = availableGrades.filter((g) => g.slug !== grade.slug);
    const fullTitle = `${grade.name} ${material.name} ${product.name}`;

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
                        <Link
                            to={`/products/${product.slug}/${getSeoSlug(product.slug, material.slug)}`}
                            className="text-white/75 no-underline hover:text-white"
                        >
                            {material.name}
                        </Link>
                        <span>/</span>
                        <span className="text-white">{grade.name}</span>
                    </nav>

                    <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-7">
                            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                                <span className="block h-[2px] w-7 bg-white" />
                                {material.name} · Grade {grade.shortName}
                            </span>

                            <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                                <span className="text-black">{grade.name}</span>{" "}
                                <span className="text-white">{product.name}</span>
                            </h1>

                            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                                {grade.overview}
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <a
                                    href={`mailto:sales@smmetalimpex.in?subject=${encodeURIComponent(
                                        `Quotation Request — ${fullTitle} — SM Metal Impex`
                                    )}`}
                                    className="group inline-flex items-center gap-2 rounded-md bg-white px-7 py-3.5 text-base font-bold text-brand-red no-underline shadow-lg shadow-black/15 transition-all duration-300 hover:bg-brand-light active:scale-[0.97]"
                                >
                                    Request a Quote
                                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>

                                <Link
                                    to={`/products/${product.slug}/${getSeoSlug(product.slug, material.slug)}`}
                                    className="group inline-flex items-center gap-2 rounded-md border-2 border-white/70 bg-transparent px-7 py-3.5 text-base font-bold text-white no-underline transition-all duration-300 hover:bg-white hover:text-brand-red"
                                >
                                    <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                                    Back to {material.name} {product.name}
                                </Link>
                            </div>
                        </div>

                        <div className="relative lg:col-span-5">
                            <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl bg-brand-dark/50 lg:block" />
                            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                <img
                                    src={product.image}
                                    alt={fullTitle}
                                    loading="eager"
                                    className="h-[260px] w-full object-cover sm:h-[320px] lg:h-[360px]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ GRADE DETAILS ============ */}
            <section className="w-full bg-white py-16 sm:py-20">
                <div className="mx-auto grid w-full max-w-[1500px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
                    <div className="lg:col-span-7">
                        <h2 className="font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
                            Material Characteristics
                        </h2>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            {grade.characteristics.map((char) => (
                                <div
                                    key={char}
                                    className="flex items-start gap-3 rounded-xl border border-black/5 bg-brand-light p-4"
                                >
                                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                                    <span className="text-sm font-semibold text-brand-dark">{char}</span>
                                </div>
                            ))}
                        </div>

                        <h2 className="mt-12 font-display text-2xl font-extrabold text-brand-dark sm:text-3xl">
                            Industrial Applications
                        </h2>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            {grade.applications.map((app) => (
                                <div
                                    key={app}
                                    className="flex items-start gap-3 rounded-xl border border-black/5 bg-brand-light p-4"
                                >
                                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                                    <span className="text-sm font-semibold text-brand-dark">{app}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-5 space-y-6">
                        <div className="rounded-2xl border border-black/5 bg-brand-light p-6 sm:p-8">
                            <h3 className="font-display text-xl font-extrabold text-brand-dark">
                                Available Forms & Standards
                            </h3>
                            <dl className="mt-5 divide-y divide-black/10">
                                <div className="py-3">
                                    <dt className="text-xs font-bold uppercase tracking-wider text-brand-red">
                                        Product
                                    </dt>
                                    <dd className="mt-1 text-sm font-semibold text-brand-dark">
                                        {product.name}
                                    </dd>
                                </div>
                                <div className="py-3">
                                    <dt className="text-xs font-bold uppercase tracking-wider text-brand-red">
                                        Material & Grade
                                    </dt>
                                    <dd className="mt-1 text-sm font-semibold text-brand-dark">
                                        {material.name} — {grade.name}
                                    </dd>
                                </div>
                                <div className="py-3">
                                    <dt className="text-xs font-bold uppercase tracking-wider text-brand-red">
                                        Standards
                                    </dt>
                                    <dd className="mt-1 text-sm font-semibold text-brand-dark">
                                        {grade.standards}
                                    </dd>
                                </div>
                                <div className="py-3">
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

                        <div className="rounded-2xl bg-brand-dark p-6 text-white sm:p-8">
                            <h3 className="font-display text-xl font-extrabold">
                                Request {grade.name} Quotation
                            </h3>
                            <p className="mt-2 text-sm text-white/75">
                                Contact SM Metal Impex for {fullTitle} pricing, dimensions, and third-party inspection availability.
                            </p>
                            <div className="mt-5 flex flex-wrap gap-3">
                                <a
                                    href={`mailto:sales@smmetalimpex.in?subject=${encodeURIComponent(
                                        `Quotation Request — ${fullTitle} — SM Metal Impex`
                                    )}`}
                                    className="inline-flex items-center gap-2 rounded-md bg-brand-red px-5 py-2.5 text-sm font-bold text-white no-underline hover:bg-white hover:text-brand-red"
                                >
                                    Request a Quote
                                    <ArrowUpRight className="h-4 w-4" />
                                </a>
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-2.5 text-sm font-bold text-white no-underline hover:bg-white hover:text-brand-dark"
                                >
                                    <Phone className="h-4 w-4" />
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ RELATED GRADES ============ */}
            {relatedGrades.length > 0 && (
                <section className="w-full bg-brand-light py-14 sm:py-16">
                    <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                        <h2 className="font-display text-2xl font-extrabold text-brand-dark">
                            Other {material.name} Grades for {product.name}
                        </h2>
                        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {relatedGrades.map((rg) => (
                                <Link
                                    key={rg.slug}
                                    to={`/products/${product.slug}/${getSeoSlug(product.slug, material.slug)}/${rg.slug}`}
                                    className="group flex items-center justify-between rounded-xl border border-[#C41620] bg-[#C41620] p-5 text-white shadow-md no-underline transition-all hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div>
                                        <span className="inline-block rounded bg-[#222222] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                                            {material.name}
                                        </span>
                                        <h3 className="mt-2 font-display text-lg font-extrabold text-white">
                                            {rg.name}
                                        </h3>
                                    </div>
                                    <ArrowRight className="h-4 w-4 text-white transition-transform group-hover:translate-x-1" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <CTA />
        </>
    );
}
