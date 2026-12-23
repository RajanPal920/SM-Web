// SM Metal Impex — central product catalogue data
// All product names are exactly as supplied. No specifications, grades or
// technical claims have been invented.

export const categories = [
    { id: "all", label: "All Products" },
    { id: "pipes", label: "Pipes & Tubes" },
    { id: "flat", label: "Sheets, Plates & Coil" },
    { id: "long", label: "Rods, Bar & Wire" },
    { id: "fittings", label: "Fittings" },
    { id: "flanges", label: "Flanges" },
    { id: "valves", label: "Valves" },
    { id: "structural", label: "Angles, Channel & Flats" },
    { id: "fastners", label: "Fastners" },
];

export const products = [
    {
        slug: "rods-bar-wire",
        name: "Rods, Bar & Wire",
        category: "long",
        categoryLabel: "Long Products",
        image: "/images/products/rod-bar.jpg",
        shortDescription:
            "Stainless steel round bars, rods and wire for machining, fasteners and fabrication.",
    },
    {
        slug: "buttweld-fittings",
        name: "Buttweld Fittings",
        category: "fittings",
        categoryLabel: "Fittings",
        image: "/images/products/buttweld-fittings.jpg",
        shortDescription:
            "Industrial elbows, tees and reducers manufactured to I.S, AGMA and DIN standards.",
    },
    {
        slug: "pipes-tubes",
        name: "Pipes & Tubes",
        category: "pipes",
        categoryLabel: "Pipes & Tubes",
        image: "/images/products/pipes.jpg",
        shortDescription:
            "Stainless steel seamless and welded pipes for process and structural applications.",
    },
    {
        slug: "wire",
        name: "Wire",
        category: "long",
        categoryLabel: "Long Products",
        image: "/images/products/wire.jpg",
        shortDescription:
            "Stainless steel industrial wire supplied in coils for manufacturing and fabrication.",
    },
    {
        slug: "sheets-plates-coil",
        name: "Sheets, Plates & Coil",
        category: "flat",
        categoryLabel: "Flat Products",
        image: "/images/products/sheet-plate.jpg",
        shortDescription:
            "Stainless steel sheets and plates with consistent finish for industrial use.",
    },
    {
        slug: "flanges",
        name: "Flanges",
        category: "flanges",
        categoryLabel: "Flanges",
        image: "/images/products/flanges.jpg",
        shortDescription:
            "Industrial pipe connection flanges available with third-party inspection.",
    },
    {
        slug: "forged-fittings",
        name: "Forged Fittings",
        category: "fittings",
        categoryLabel: "Fittings",
        image: "/images/products/forged-fittings.jpg",
        shortDescription:
            "Forged pipe fittings — couplings, nipples, unions, plugs and related components.",
    },
    {
        slug: "valves",
        name: "Valves",
        category: "valves",
        categoryLabel: "Valves",
        image: "/images/products/valves.jpg",
        shortDescription:
            "Industrial valves for flow-control applications — manufactured to I.S, AGMA and DIN standards.",
    },
    {
        slug: "angles-channel-flats",
        name: "Angles - Chanel & Flats",
        category: "structural",
        categoryLabel: "Angles, Channel & Flats",
        image: "/images/products/angles-channel-flats.jpg",
        shortDescription:
            "Industrial angles, channels and flats in stainless steel and other metals.",
    },
    {
        slug: "fastners",
        name: "Fastners",
        category: "fastners",
        categoryLabel: "Fastners",
        image: "/images/products/fastners.jpg",
        shortDescription:
            "Industrial fasteners including nuts, bolts, studs and washers for pipe and structural assemblies.",
    },
];