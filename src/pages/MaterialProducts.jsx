import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import { products } from "../data/products";
import {
    allMaterials,
    getProductsForMaterial,
    getSeoSlug,
    getProductMaterialImage,
} from "../data/productNavigation";
import NotFound from "./NotFound";

export default function MaterialProducts() {
    const { materialSlug } = useParams();
    const material = allMaterials.find((m) => m.slug === materialSlug);

    useEffect(() => {
        if (material) {
            document.title = `${material.name} Products | SM Metal Impex`;
        }
    }, [material]);

    if (!material) {
        return <NotFound />;
    }

    const applicableProducts = getProductsForMaterial(material.slug, products);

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
                    <nav
                        className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white/70"
                        aria-label="Breadcrumb"
                    >
                        <Link to="/" className="text-white/75 no-underline hover:text-white">
                            Home
                        </Link>
                        <span>/</span>
                        <Link to="/materials" className="text-white/75 no-underline hover:text-white">
                            Materials
                        </Link>
                        <span>/</span>
                        <span className="text-white">{material.name}</span>
                    </nav>

                    <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-7">
                            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                                <span className="block h-[2px] w-7 bg-white" />
                                Material {material.number} · Product Catalogue
                            </span>

                            <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                                <span className="text-black">{material.name}</span>{" "}
                                <span className="text-white">Products</span>
                            </h1>

                            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                                {material.overview}
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <a
                                    href={`mailto:sales@smmetalimpex.in?subject=${encodeURIComponent(
                                        `Quotation Request — ${material.name} Products — SM Metal Impex`
                                    )}`}
                                    className="group inline-flex items-center gap-2 rounded-md bg-white px-7 py-3.5 text-base font-bold text-brand-red no-underline shadow-lg shadow-black/15 transition-all duration-300 hover:bg-brand-light active:scale-[0.97]"
                                >
                                    Request a Quote
                                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>

                                <Link
                                    to="/materials"
                                    className="group inline-flex items-center gap-2 rounded-md border-2 border-white/70 bg-transparent px-7 py-3.5 text-base font-bold text-white no-underline transition-all duration-300 hover:bg-white hover:text-brand-red"
                                >
                                    <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                                    All Materials
                                </Link>
                            </div>
                        </div>

                        <div className="relative lg:col-span-5">
                            <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl bg-brand-dark/50 lg:block" />
                            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                <img
                                    src={material.image}
                                    alt={material.name}
                                    loading="eager"
                                    className="h-[260px] w-full object-cover sm:h-[320px] lg:h-[360px]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ APPLICABLE PRODUCTS ============ */}
            <section className="w-full bg-brand-light py-16 sm:py-20 lg:py-24">
                <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                    <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                                <Layers className="h-4 w-4" />
                                Verified {material.name} Range
                            </span>
                            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-dark sm:text-4xl">
                                {material.name} Products
                            </h2>
                        </div>
                        <span className="inline-flex items-center rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-dark shadow-sm">
                            {applicableProducts.length} Products Available
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {applicableProducts.map((product) => (
                            <article
                                key={product.slug}
                                className="group relative flex flex-col overflow-hidden rounded-xl border border-[#C41620] bg-[#C41620] shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5]">
                                    <img
                                        src={getProductMaterialImage(product, material)}
                                        alt={`${material.name} ${product.name}`}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    />
                                </div>

                                <div className="flex flex-1 flex-col p-5 text-white">
                                    <span className="inline-block w-fit rounded bg-[#222222] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                                        {product.categoryLabel}
                                    </span>
                                    <h3 className="mt-2.5 font-display text-lg font-extrabold tracking-tight text-white">
                                        {material.name} {product.name}
                                    </h3>
                                    <p className="mt-2 flex-1 text-sm leading-relaxed text-white/90">
                                        {product.shortDescription}
                                    </p>
                                    <div className="mt-4 border-t border-white/20 pt-3.5">
                                        <Link
                                            to={`/products/${product.slug}/${getSeoSlug(product.slug, material.slug)}`}
                                            className="inline-flex items-center gap-2 text-sm font-bold text-white no-underline transition-opacity hover:opacity-85"
                                        >
                                            View Details
                                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
