export default function PageHeader({ eyebrow, title, description }) {
    return (
        <section className="w-full bg-brand-dark py-12 sm:py-16 lg:py-20">
            <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                    <span className="block h-[2px] w-7 bg-brand-red" />
                    {eyebrow}
                </span>
                <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                    {title}
                </h1>
                {description && (
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                        {description}
                    </p>
                )}
            </div>
        </section>
    );
}