import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, ImageOff } from "lucide-react";
import { products } from "../data/products";
import { getMaterialsForProduct, getSeoSlug, getProductMaterialImage } from "../data/productNavigation";
import NotFound from "./NotFound";

export default function ProductMaterials() {
    const { productSlug } = useParams();
    const product = products.find((p) => p.slug === productSlug);

    if (!product) {
        return <NotFound />;
    }

    const applicableMaterials = getMaterialsForProduct(product.slug);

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
                        <span className="text-white">{product.name}</span>
                    </nav>

                    <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-7">
                            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white/90">
                                <span className="block h-[2px] w-7 bg-white" />
                                {product.categoryLabel} · Select Material
                            </span>

                            <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                                {product.name.split(" ").map((word, idx) => (
                                    <span key={idx} className={idx % 2 === 0 ? "text-black" : "text-white"}>
                                        {word}{" "}
                                    </span>
                                ))}
                            </h1>

                            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                                {product.overview}
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <a
                                    href={`mailto:sales@smmetalimpex.in?subject=${encodeURIComponent(
                                        `Quotation Request — ${product.name} — SM Metal Impex`
                                    )}`}
                                    className="group inline-flex items-center gap-2 rounded-md bg-white px-7 py-3.5 text-base font-bold text-brand-red no-underline shadow-lg shadow-black/15 transition-all duration-300 hover:bg-brand-light active:scale-[0.97]"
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

                        <div className="relative lg:col-span-5">
                            <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl bg-brand-dark/50 lg:block" />
                            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="eager"
                                    onError={(e) => {
                                        e.currentTarget.src = "/images/products/pipes.jpg";
                                    }}
                                    className="h-[260px] w-full object-cover sm:h-[320px] lg:h-[360px]"
                                />

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ APPLICABLE MATERIALS GRID ============ */}
            <section className="w-full bg-brand-light py-16 sm:py-20 lg:py-24">
                <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                    <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                                <Layers className="h-4 w-4" />
                                Step 02 · Material Selection
                            </span>
                            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-dark sm:text-4xl">
                                Available Materials for {product.name}
                            </h2>
                            <p className="mt-3 max-w-2xl text-base text-brand-dark/65">
                                Select a material below to view {product.name.toLowerCase()} specifications, available grades, and technical details.
                            </p>
                        </div>
                        <span className="inline-flex items-center rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-dark shadow-sm">
                            {applicableMaterials.length} Materials Available
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {applicableMaterials.map((material) => {
                            const cardImage = getProductMaterialImage(product, material);
                            return (
                            <Link
                                key={material.slug}
                                to={`/products/${product.slug}/${getSeoSlug(product.slug, material.slug)}`}
                                className="group relative flex flex-col overflow-hidden rounded-xl border border-[#C41620] bg-[#C41620] shadow-md no-underline transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F5F5]">
                                    {cardImage ? (
                                        <img
                                            src={cardImage}
                                            alt={`${material.name} ${product.name}`}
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

                                <div className="flex flex-1 flex-col p-5 text-white">
                                    <span className="inline-block w-fit rounded bg-[#222222] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                                        {material.name}
                                    </span>
                                    <h3 className="mt-2.5 font-display text-lg font-extrabold tracking-tight text-white">
                                        {material.name} {product.name}
                                    </h3>
                                    <p className="mt-2 flex-1 text-sm leading-relaxed text-white/90">
                                        {product.shortDescription} Supplied in {material.name.toLowerCase()} to {product.standards}.
                                    </p>
                                    <div className="mt-4 border-t border-white/20 pt-3.5">
                                        <span className="inline-flex items-center gap-2 text-sm font-bold text-white transition-opacity group-hover:opacity-85">
                                            Explore Details
                                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                            );
                        })}
                    </div>
                </div>
            </section>
        </>
    );
}
