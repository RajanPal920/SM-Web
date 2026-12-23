import PageHeader from "../components/PageHeader";

const materials = [
    "Stainless Steel",
    "Carbon Steel",
    "Alloy Steel",
    "Nickel Alloy",
    "Copper",
    "Brass",
    "Monel",
    "Inconel",
    "Aluminium",
    "Hastelloy",
    "Lead",
];

const productForms = [
    "Pipes",
    "Tubes",
    "Rods",
    "Sheets",
    "Plates",
    "Wires",
    "Angles",
    "Coils",
    "Strips",
];

const grades = ["304", "304L", "310", "316", "316L", "410"];

export default function Materials() {
    return (
        <>
            <PageHeader
                eyebrow="Materials"
                title="Materials We Handle"
                description="A complete spectrum of metals in the shape of pipes, tubes, rods, sheets, plates, wires, angles, coils and strips."
            />

            <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
                <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-10">
                    <h2 className="font-display text-2xl font-extrabold tracking-tight text-brand-dark sm:text-3xl">
                        Materials
                    </h2>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                        {materials.map((m) => (
                            <span
                                key={m}
                                className="rounded-full border border-brand-dark/10 bg-brand-light px-4 py-2 text-sm font-semibold text-brand-dark"
                            >
                                {m}
                            </span>
                        ))}
                    </div>

                    <h2 className="mt-12 font-display text-2xl font-extrabold tracking-tight text-brand-dark sm:text-3xl">
                        Product Forms
                    </h2>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                        {productForms.map((f) => (
                            <span
                                key={f}
                                className="rounded-md border border-brand-dark/10 bg-brand-light px-4 py-2 text-sm font-semibold text-brand-dark"
                            >
                                {f}
                            </span>
                        ))}
                    </div>

                    <h2 className="mt-12 font-display text-2xl font-extrabold tracking-tight text-brand-dark sm:text-3xl">
                        Stainless Steel Grades We Specialize In
                    </h2>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                        {grades.map((g) => (
                            <span
                                key={g}
                                className="rounded-md border-2 border-brand-red bg-brand-red px-4 py-1.5 font-display text-sm font-extrabold text-white"
                            >
                                {g}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}