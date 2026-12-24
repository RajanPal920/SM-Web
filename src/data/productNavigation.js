// Centralized Product -> Material -> Grade navigation data for SM Metal Impex
// Preserves all 10 existing products and maps them to the 9 material categories.

export const allMaterials = [
    {
        slug: "stainless-steel",
        name: "Stainless Steel",
        number: "01",
        image: "/images/materials/stainless-steel.jpg",
        shortDescription:
            "Corrosion-resistant austenitic and martensitic stainless steel grades for demanding industrial environments.",
        overview:
            "Stainless Steel is our flagship material category, supplied in grades 304, 304L, 310, 316, 316L, and 410 across pipes, tubes, rods, bars, sheets, plates, wire, fittings, flanges, valves, and fasteners.",
        characteristics: [
            "High corrosion and oxidation resistance",
            "Excellent weldability and formability",
            "Hygienic and easy to clean surface",
            "Reliable performance across wide temperature ranges",
        ],
    },
    {
        slug: "carbon-steel",
        name: "Carbon Steel",
        number: "02",
        image: "/images/materials/carbon-steel.jpg",
        shortDescription:
            "High-strength carbon steel (CS) and mild steel (MS) solutions for structural and pressure applications.",
        overview:
            "Carbon Steel offers exceptional mechanical strength, durability, and cost-effectiveness for oil & gas, power generation, and structural engineering.",
        characteristics: [
            "High tensile and yield strength",
            "Cost-effective for large-scale industrial piping",
            "Good machinability and weldability",
            "Available in Seamless, ERW, and IBR certified forms",
        ],
    },
    {
        slug: "alloy-steel",
        name: "Alloy Steel",
        number: "03",
        image: "/images/materials/alloy-steel.jpg",
        shortDescription:
            "Chromium-molybdenum and alloyed steels engineered for high-temperature and high-pressure service.",
        overview:
            "Alloy Steel components are designed to withstand elevated temperatures, thermal cycling, and high-pressure fluid transport in refineries and power plants.",
        characteristics: [
            "Superior creep and heat resistance",
            "Enhanced hardness and wear resistance",
            "Suitable for high-pressure boiler and refinery lines",
            "Tested to I.S, AGMA, and DIN standards",
        ],
    },
    {
        slug: "duplex-super-duplex",
        name: "Duplex & Super Duplex",
        number: "04",
        // TODO: Add correct Duplex & Super Duplex image at public/images/materials/duplex-super-duplex.jpg
        image: "/images/materials/duplex-super-duplex.jpg",
        shortDescription:
            "Two-phase ferritic-austenitic alloys combining high strength with exceptional chloride stress-corrosion resistance.",
        overview:
            "Duplex and Super Duplex steels provide roughly twice the yield strength of standard austenitic stainless steels along with superior resistance to pitting and crevice corrosion.",
        characteristics: [
            "High resistance to chloride stress corrosion cracking",
            "Nearly double the strength of standard 300-series SS",
            "Ideal for offshore, marine, and chemical processing",
            "Reduced wall thickness and weight savings",
        ],
    },
    {
        slug: "monel",
        name: "Monel",
        number: "05",
        // TODO: Add correct Monel image at public/images/materials/monel.jpg
        image: "/images/materials/monel.jpg",
        shortDescription:
            "Nickel-copper alloys offering outstanding resistance to seawater, hydrofluoric acid, and alkalis.",
        overview:
            "Monel alloys are widely used in marine engineering, chemical processing, and oil refining where resistance to corrosive media and seawater is critical.",
        characteristics: [
            "Exceptional resistance to seawater and brine",
            "High resistance to hydrofluoric and sulfuric acids",
            "Maintains mechanical properties at sub-zero temperatures",
            "Good ductility and thermal conductivity",
        ],
    },
    {
        slug: "nickel",
        name: "Nickel",
        number: "06",
        image: "/images/materials/nickel-alloy.jpg",
        shortDescription:
            "Commercially pure nickel and nickel-base alloys for caustic alkalis and high-purity chemical handling.",
        overview:
            "Nickel products provide unmatched resistance to caustic alkalis, halogens, and high-temperature corrosion in chemical and petrochemical plants.",
        characteristics: [
            "Outstanding resistance to caustic soda and alkalis",
            "High thermal and electrical conductivity",
            "Retains strength at elevated temperatures",
            "Low gas content and high purity options",
        ],
    },
    {
        slug: "inconel",
        name: "Inconel",
        number: "07",
        // TODO: Add correct Inconel image at public/images/materials/inconel.jpg
        image: "/images/materials/inconel.jpg",
        shortDescription:
            "Nickel-chromium superalloys engineered for extreme heat, oxidation, and corrosive industrial environments.",
        overview:
            "Inconel alloys excel in extreme-temperature applications where standard steels would oxidize or lose structural integrity.",
        characteristics: [
            "Extreme high-temperature oxidation resistance",
            "High creep-rupture strength under thermal stress",
            "Resistant to carburization and nitridation",
            "Ideal for heat exchangers, furnaces, and chemical reactors",
        ],
    },
    {
        slug: "copper",
        name: "Copper",
        number: "08",
        image: "/images/materials/copper-alloy.jpg",
        shortDescription:
            "Copper, brass, and copper-nickel alloys for heat transfer, electrical, and marine piping applications.",
        overview:
            "Copper and copper alloys offer superior thermal and electrical conductivity, biofouling resistance, and ease of fabrication.",
        characteristics: [
            "Superior thermal and electrical conductivity",
            "Natural resistance to marine biofouling",
            "Excellent formability and joining characteristics",
            "Long service life in heat exchangers and condensers",
        ],
    },
    {
        slug: "titanium",
        name: "Titanium",
        number: "09",
        // TODO: Add correct Titanium image at public/images/materials/titanium.jpg
        image: "/images/materials/titanium.jpg",
        shortDescription:
            "Lightweight, high-strength titanium grades with immunity to seawater and oxidizing acid corrosion.",
        overview:
            "Titanium combines an exceptional strength-to-weight ratio with near-complete immunity to corrosion in seawater, chlorides, and oxidizing environments.",
        characteristics: [
            "Highest strength-to-weight ratio among structural metals",
            "Complete immunity to seawater and wet chlorine",
            "Non-magnetic and biocompatible",
            "Ideal for aerospace, chemical, and desalination plants",
        ],
    },
];

// Grade catalog with verified details (no fabricated chemical/mechanical tables where unverified)
export const gradeCatalog = {
    "ss-304": {
        slug: "ss-304",
        name: "SS 304",
        materialSlug: "stainless-steel",
        shortName: "304",
        overview:
            "Grade 304 is the most versatile and widely used austenitic stainless steel, offering excellent corrosion resistance, formability, and weldability.",
        characteristics: [
            "Austenitic chromium-nickel stainless steel",
            "Good resistance to atmospheric corrosion and many organic/inorganic chemicals",
            "Excellent deep drawing and forming characteristics",
            "Non-magnetic in the annealed condition",
        ],
        standards: "I.S, AGMA, DIN Standards and IPPS",
        applications: [
            "Chemical and petrochemical processing",
            "Food and beverage equipment",
            "Architectural and structural fabrication",
            "Heat exchangers and process piping",
        ],
    },
    "ss-304l": {
        slug: "ss-304l",
        name: "SS 304L",
        materialSlug: "stainless-steel",
        shortName: "304L",
        overview:
            "Grade 304L is the low-carbon version of 304, specifically designed to minimize carbide precipitation during welding and prevent intergranular corrosion.",
        characteristics: [
            "Low carbon content for superior weldability",
            "Eliminates need for post-weld annealing in heavy sections",
            "Maintains corrosion resistance in welded assemblies",
            "Excellent toughness at cryogenic temperatures",
        ],
        standards: "I.S, AGMA, DIN Standards and IPPS",
        applications: [
            "Heavy-gauge welded piping and vessels",
            "Pharmaceutical and food processing lines",
            "Chemical storage tanks",
            "Cryogenic equipment",
        ],
    },
    "ss-310": {
        slug: "ss-310",
        name: "SS 310",
        materialSlug: "stainless-steel",
        shortName: "310",
        overview:
            "Grade 310 is a high-chromium, high-nickel austenitic stainless steel engineered for high-temperature oxidation resistance and thermal cycling.",
        characteristics: [
            "High oxidation resistance in continuous service",
            "Good strength at elevated temperatures",
            "Resistant to sulfidation and carburization",
            "Suitable for furnace and heat-treatment environments",
        ],
        standards: "I.S, AGMA, DIN Standards and IPPS",
        applications: [
            "Furnace parts and heat-treatment baskets",
            "Oil burner and boiler components",
            "High-temperature process piping",
            "Thermal oxidizers",
        ],
    },
    "ss-316": {
        slug: "ss-316",
        name: "SS 316",
        materialSlug: "stainless-steel",
        shortName: "316",
        overview:
            "Grade 316 is a molybdenum-bearing austenitic stainless steel that provides significantly improved resistance to pitting and crevice corrosion in chloride environments.",
        characteristics: [
            "Molybdenum addition enhances chloride and acid resistance",
            "Superior pitting and crevice corrosion resistance",
            "High creep and tensile strength at elevated temperatures",
            "Excellent weldability and formability",
        ],
        standards: "I.S, AGMA, DIN Standards and IPPS",
        applications: [
            "Marine and coastal equipment",
            "Chemical and pharmaceutical processing",
            "Pulp and paper manufacturing",
            "Oil refineries and offshore piping",
        ],
    },
    "ss-316l": {
        slug: "ss-316l",
        name: "SS 316L",
        materialSlug: "stainless-steel",
        shortName: "316L",
        overview:
            "Grade 316L is the extra-low-carbon version of 316, combining molybdenum-enhanced corrosion resistance with immunity to sensitization in welded joints.",
        characteristics: [
            "Extra-low carbon prevents carbide precipitation during welding",
            "High resistance to chlorides, bromides, and fatty acids",
            "Ideal for heavy-wall welded components",
            "Hygienic and easy to sterilize",
        ],
        standards: "I.S, AGMA, DIN Standards and IPPS",
        applications: [
            "Pharmaceutical and biotechnology piping",
            "Marine and offshore process systems",
            "Chemical reactors and heat exchangers",
            "High-purity fluid handling",
        ],
    },
    "ss-410": {
        slug: "ss-410",
        name: "SS 410",
        materialSlug: "stainless-steel",
        shortName: "410",
        overview:
            "Grade 410 is a basic martensitic stainless steel that can be heat-treated to achieve high mechanical strength, hardness, and wear resistance.",
        characteristics: [
            "Hardenable by heat treatment",
            "Good wear and abrasion resistance",
            "Moderate corrosion resistance in mild atmospheres",
            "Magnetic in all conditions",
        ],
        standards: "I.S, AGMA, DIN Standards and IPPS",
        applications: [
            "Valve stems, seats, and pump shafts",
            "Fasteners, bolts, and nuts",
            "Steam turbine components",
            "Industrial machinery parts",
        ],
    },
    "cs-a105": {
        slug: "cs-a105",
        name: "ASTM A105",
        materialSlug: "carbon-steel",
        shortName: "A105",
        overview: "ASTM A105 is a standard forged carbon steel grade for ambient and higher-temperature pressure piping components.",
        characteristics: ["High mechanical strength", "Good weldability", "Cost-effective pressure service", "Reliable toughness"],
        standards: "ASTM A105 · I.S · DIN",
        applications: ["Flanges & forged fittings", "High-pressure piping", "Oil & gas refineries", "Power generation"],
    },
    "cs-a106-gr-b": {
        slug: "cs-a106-gr-b",
        name: "ASTM A106 Gr. B",
        materialSlug: "carbon-steel",
        shortName: "A106 Gr. B",
        overview: "ASTM A106 Grade B is a seamless carbon steel grade designed for high-temperature and high-pressure industrial service.",
        characteristics: ["Seamless construction", "High-temperature service", "Uniform wall thickness", "Good formability"],
        standards: "ASTM A106 · ASME SA106",
        applications: ["Boiler & superheater lines", "Refinery process piping", "Petrochemical plants", "Steam lines"],
    },
    "as-p11": {
        slug: "as-p11",
        name: "ASTM A335 P11",
        materialSlug: "alloy-steel",
        shortName: "P11",
        overview: "ASTM A335 P11 is a chromium-molybdenum alloy steel engineered for elevated-temperature power and refinery service.",
        characteristics: ["Creep resistance", "Elevated temperature strength", "Oxidation resistance", "Good weldability"],
        standards: "ASTM A335 · ASME SA335",
        applications: ["Power plant headers", "Heat exchangers", "Refinery heaters", "High-pressure steam lines"],
    },
    "as-p22": {
        slug: "as-p22",
        name: "ASTM A335 P22",
        materialSlug: "alloy-steel",
        shortName: "P22",
        overview: "ASTM A335 P22 offers enhanced 2.25% Cr - 1% Mo alloy strength for demanding high-temperature industrial piping.",
        characteristics: ["High creep-rupture strength", "Thermal fatigue resistance", "Corrosion resistance", "Heavy-duty service"],
        standards: "ASTM A335 · ASME SA335",
        applications: ["Power generation boilers", "Petrochemical reactors", "High-temperature piping", "Process vessels"],
    },
    "duplex-2205": {
        slug: "duplex-2205",
        name: "Duplex 2205",
        materialSlug: "duplex-super-duplex",
        shortName: "2205",
        overview: "Duplex 2205 (UNS S32205) is a nitrogen-enhanced ferritic-austenitic steel with high strength and chloride resistance.",
        characteristics: ["High yield strength", "Chloride stress-corrosion resistance", "Pitting resistance", "Good weldability"],
        standards: "ASTM A790 · A182 · A240",
        applications: ["Offshore & marine systems", "Chemical processing", "Desalination plants", "Oil & gas flowlines"],
    },
    "super-duplex-2507": {
        slug: "super-duplex-2507",
        name: "Super Duplex 2507",
        materialSlug: "duplex-super-duplex",
        shortName: "2507",
        overview: "Super Duplex 2507 (UNS S32750) is engineered for severe chloride and marine environments requiring maximum strength.",
        characteristics: ["Extreme pitting resistance", "Very high mechanical strength", "Seawater immunity", "Low thermal expansion"],
        standards: "ASTM A790 · A182 · A240",
        applications: ["Subsea & offshore piping", "Seawater cooling", "Chemical tankers", "High-pressure manifolds"],
    },
    "monel-400": {
        slug: "monel-400",
        name: "Monel 400",
        materialSlug: "monel",
        shortName: "400",
        overview: "Monel 400 (UNS N04400) is a nickel-copper alloy with exceptional resistance to seawater, hydrofluoric acid, and alkalis.",
        characteristics: ["Seawater corrosion immunity", "Acid & alkali resistance", "Sub-zero toughness", "High ductility"],
        standards: "ASTM B164 · B165 · B564",
        applications: ["Marine engineering", "Chemical processing", "Heat exchangers", "Valves & pump shafts"],
    },
    "nickel-200": {
        slug: "nickel-200",
        name: "Nickel 200",
        materialSlug: "nickel",
        shortName: "200",
        overview: "Nickel 200 (UNS N02200) is commercially pure wrought nickel offering outstanding resistance to caustic alkalis.",
        characteristics: ["Caustic soda resistance", "High thermal conductivity", "Low gas content", "Good mechanical properties"],
        standards: "ASTM B160 · B161 · B162",
        applications: ["Caustic evaporators", "Chemical reactors", "Food processing", "Electronic components"],
    },
    "inconel-625": {
        slug: "inconel-625",
        name: "Inconel 625",
        materialSlug: "inconel",
        shortName: "625",
        overview: "Inconel 625 (UNS N06625) is a nickel-chromium-molybdenum superalloy with high strength and oxidation resistance.",
        characteristics: ["Extreme heat resistance", "Pitting & crevice immunity", "High fatigue strength", "Cryogenic to high-temp stability"],
        standards: "ASTM B444 · B446 · B564",
        applications: ["Aerospace & exhausts", "Chemical processing", "Marine & offshore", "Heat-treatment equipment"],
    },
    "cu-ni-90-10": {
        slug: "cu-ni-90-10",
        name: "Cu-Ni 90/10",
        materialSlug: "copper",
        shortName: "90/10",
        overview: "Copper-Nickel 90/10 (C70600) provides superior resistance to seawater corrosion and marine biofouling.",
        characteristics: ["Marine biofouling resistance", "High thermal conductivity", "Excellent fabricability", "Long service life"],
        standards: "ASTM B111 · B466 · B467",
        applications: ["Marine condensers", "Desalination plants", "Shipbuilding piping", "Heat exchangers"],
    },
    "ti-gr-5": {
        slug: "ti-gr-5",
        name: "Titanium Grade 5",
        materialSlug: "titanium",
        shortName: "Gr. 5",
        overview: "Titanium Grade 5 (Ti-6Al-4V) is the most widely used titanium alloy, offering high strength-to-weight ratio and corrosion resistance.",
        characteristics: ["High tensile strength", "Lightweight aerospace grade", "Corrosion immunity", "Heat treatable"],
        standards: "ASTM B348 · B265 · B381",
        applications: ["Aerospace & marine", "High-strength fasteners", "Chemical reactors", "Offshore components"],
    },
    "ss-321": {
        slug: "ss-321",
        name: "SS 321",
        materialSlug: "stainless-steel",
        shortName: "321",
        overview: "Grade 321 is a titanium-stabilized austenitic stainless steel offering excellent resistance to intergranular corrosion at high temperatures.",
        characteristics: ["Titanium stabilized", "High-temperature oxidation resistance", "Good creep strength", "Excellent weldability"],
        standards: "I.S · AGMA · DIN · ASTM A240/A312",
        applications: ["High-temperature piping", "Exhaust manifolds", "Heat exchangers", "Refinery equipment"],
    },
    "ss-347": {
        slug: "ss-347",
        name: "SS 347",
        materialSlug: "stainless-steel",
        shortName: "347",
        overview: "Grade 347 is a columbium/niobium-stabilized austenitic stainless steel for continuous high-temperature and welded service.",
        characteristics: ["Niobium stabilized", "Superior intergranular corrosion resistance", "High-temperature strength", "Good formability"],
        standards: "I.S · AGMA · DIN · ASTM A240/A312",
        applications: ["Boiler tubes", "Refinery heaters", "Welded pressure vessels", "Chemical processing"],
    },
    "ss-904l": {
        slug: "ss-904l",
        name: "SS 904L",
        materialSlug: "stainless-steel",
        shortName: "904L",
        overview: "Grade 904L is a non-stabilized low-carbon high-alloy austenitic stainless steel with added copper for severe acid resistance.",
        characteristics: ["Sulfuric & phosphoric acid resistance", "High pitting & crevice resistance", "Non-magnetic", "Good weldability"],
        standards: "ASTM B625 · B677 · DIN",
        applications: ["Chemical & fertilizer plants", "Seawater cooling", "Pharmaceutical equipment", "Scrubber systems"],
    },
    "cs-a53-gr-b": {
        slug: "cs-a53-gr-b",
        name: "ASTM A53 Gr. B",
        materialSlug: "carbon-steel",
        shortName: "A53 Gr. B",
        overview: "ASTM A53 Grade B is a standard carbon steel grade for mechanical, pressure, and structural piping applications.",
        characteristics: ["Seamless & ERW options", "Good structural strength", "Easy weldability", "Cost-effective"],
        standards: "ASTM A53 · ASME SA53",
        applications: ["Steam, water & gas lines", "Structural piling", "Refinery utilities", "Industrial piping"],
    },
    "cs-api-5l": {
        slug: "cs-api-5l",
        name: "API 5L Gr. B",
        materialSlug: "carbon-steel",
        shortName: "API 5L",
        overview: "API 5L Grade B is a line pipe specification for oil, gas, and petrochemical transportation systems.",
        characteristics: ["High toughness", "Pipeline grade", "Consistent weldability", "Pressure tested"],
        standards: "API 5L · I.S · DIN",
        applications: ["Oil & gas pipelines", "Petrochemical plants", "Transmission lines", "Refinery piping"],
    },
    "as-p91": {
        slug: "as-p91",
        name: "ASTM A335 P91",
        materialSlug: "alloy-steel",
        shortName: "P91",
        overview: "ASTM A335 P91 is a 9Cr-1Mo-V alloy steel engineered for ultra-supercritical power plants and high-temperature service.",
        characteristics: ["Ultra-high creep strength", "Thermal fatigue resistance", "Reduced wall thickness", "High-temp stability"],
        standards: "ASTM A335 · ASME SA335",
        applications: ["Power plant main steam lines", "Superheater headers", "Refinery reactors", "High-pressure boilers"],
    },
    "monel-k500": {
        slug: "monel-k500",
        name: "Monel K500",
        materialSlug: "monel",
        shortName: "K500",
        overview: "Monel K500 is an age-hardenable nickel-copper alloy combining Monel 400 corrosion resistance with higher strength and hardness.",
        characteristics: ["Age-hardenable high strength", "Seawater immunity", "Low magnetic permeability", "Wear resistance"],
        standards: "ASTM B865 · QQ-N-286",
        applications: ["Pump shafts & impellers", "Marine fasteners", "Oil well drill collars", "Valve trim"],
    },
    "nickel-201": {
        slug: "nickel-201",
        name: "Nickel 201",
        materialSlug: "nickel",
        shortName: "201",
        overview: "Nickel 201 (UNS N02201) is the low-carbon version of Nickel 200, preferred for service above 315°C.",
        characteristics: ["Low carbon content", "High-temperature caustic resistance", "Prevents graphitization", "High thermal conductivity"],
        standards: "ASTM B160 · B161 · B162",
        applications: ["High-temp caustic evaporators", "Chemical reactors", "Heat exchangers", "Synthetic fiber production"],
    },
    "inconel-600": {
        slug: "inconel-600",
        name: "Inconel 600",
        materialSlug: "inconel",
        shortName: "600",
        overview: "Inconel 600 (UNS N06600) is a nickel-chromium alloy for high-temperature oxidation and chloride stress-corrosion resistance.",
        characteristics: ["High-temperature oxidation resistance", "Chloride stress-corrosion immunity", "Good mechanical strength", "Carburization resistance"],
        standards: "ASTM B166 · B167 · B168",
        applications: ["Furnace muffles & retorts", "Heat-treatment fixtures", "Chemical processing", "Nuclear steam generators"],
    },
    "inconel-800": {
        slug: "inconel-800",
        name: "Inconel 800",
        materialSlug: "inconel",
        shortName: "800",
        overview: "Inconel 800 (UNS N08800) is an iron-nickel-chromium alloy offering high strength and resistance to oxidation and carburization at elevated temperatures.",
        characteristics: ["High-temperature creep strength", "Oxidation & carburization resistance", "Thermal stability", "Good weldability"],
        standards: "ASTM B407 · B408 · B409",
        applications: ["Petrochemical cracker tubes", "Industrial furnaces", "Heat exchangers", "Power generation"],
    },
    "cu-c11000": {
        slug: "cu-c11000",
        name: "Copper C11000",
        materialSlug: "copper",
        shortName: "C11000",
        overview: "Electrolytic Tough Pitch (ETP) Copper C11000 offers maximum electrical and thermal conductivity for industrial applications.",
        characteristics: ["Maximum electrical conductivity", "Superior thermal transfer", "Excellent formability", "Corrosion resistance"],
        standards: "ASTM B152 · B187 · B75",
        applications: ["Electrical busbars", "Heat exchangers", "Plumbing & HVAC", "Industrial grounding"],
    },
    "cu-ni-70-30": {
        slug: "cu-ni-70-30",
        name: "Cu-Ni 70/30",
        materialSlug: "copper",
        shortName: "70/30",
        overview: "Copper-Nickel 70/30 (C71500) provides superior erosion-corrosion resistance in high-velocity seawater applications.",
        characteristics: ["High-velocity seawater resistance", "Biofouling immunity", "Higher strength than 90/10", "Good weldability"],
        standards: "ASTM B111 · B466 · B467",
        applications: ["Marine condensers", "Offshore seawater piping", "Desalination plants", "Shipbuilding"],
    },
};

import { productMaterialMap, productMaterialImages } from "./productCategories";
export { productMaterialMap, productMaterialImages };

export function getMaterialsForProduct(productSlug) {
    const config = productMaterialMap[productSlug];
    if (!config) return [];
    return config.materials
        .map((mSlug) => allMaterials.find((m) => m.slug === mSlug))
        .filter(Boolean);
}

export function getGradesForProductMaterial(productSlug, materialSlug) {
    const config = productMaterialMap[productSlug];
    if (!config) return [];
    return Object.values(gradeCatalog).filter((g) => g.materialSlug === materialSlug);
}

export function getSeoSlug(productSlug, materialSlug) {
    return `${materialSlug}-${productSlug}-manufactured-in-mumbai`;
}

export function resolveMaterialFromParam(productSlug, materialParam) {
    const applicable = getMaterialsForProduct(productSlug);
    return (
        applicable.find(
            (m) =>
                m.slug === materialParam ||
                getSeoSlug(productSlug, m.slug) === materialParam
        ) || null
    );
}

export function getProductsForMaterial(materialSlug, allProducts) {
    return allProducts.filter((p) => {
        const config = productMaterialMap[p.slug];
        return config && config.materials.includes(materialSlug);
    });
}

export function getProductMaterialImage(product, material) {
    if (!product) return null;
    if (material) {
        const custom = productMaterialImages[`${product.slug}/${material.slug}`];
        if (custom) return custom;
    }
    return product.image;
}
