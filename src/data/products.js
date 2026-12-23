// SM Metal Impex — Product catalogue data
// All product names are exactly as supplied. No specifications, grades or
// technical claims have been invented beyond what the company source supports.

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
        overview:
            "SM Metal Impex supplies rods, bars and wire in stainless steel and other industrial metals — in round bars, hex bars, rods and coils. Products are manufactured in-house and tested through our quality management system.",
        specifications: [
            { label: "Forms", value: "Round bars · Hex bars · Rods · Wire coils" },
            { label: "Materials", value: "Stainless Steel · Carbon Steel · Alloy Steel · Nickel Alloy" },
            { label: "Standards", value: "I.S · AGMA · DIN · IPPS" },
            { label: "Inspection", value: "Third-party inspection available" },
        ],
        grades: ["304", "304L", "310", "316", "316L", "410"],
        types: ["Round Bar", "Hex Bar", "Rod", "Wire"],
        applications: [
            "Industrial machining",
            "Fastener manufacturing",
            "Fabrication",
            "Valve & pump components",
        ],
        industries: ["Oil Refineries", "Chemical Plants", "Industrial Machineries", "Power Industries"],
        standards: "I.S, AGMA, DIN Standards and IPPS",
    },
    {
        slug: "buttweld-fittings",
        name: "Buttweld Fittings",
        category: "fittings",
        categoryLabel: "Fittings",
        image: "/images/products/buttweld-fittings.jpg",
        shortDescription:
            "Industrial elbows, tees and reducers manufactured to I.S, AGMA and DIN standards.",
        overview:
            "SM Metal Impex is an Authorised Manufacturer of Buttweld Fittings — including IBR Pipe Fittings. Fittings are produced under our in-house quality assessment process and finished product testing.",
        specifications: [
            { label: "Types", value: "Elbows · Tees · Reducers · Stub Ends · Caps" },
            { label: "Manufacturing", value: "Buttweld (BW) with Ferrules" },
            { label: "Standards", value: "I.S · AGMA · DIN · IPPS" },
            { label: "Inspection", value: "In-house + third-party inspection" },
        ],
        grades: ["304", "304L", "310", "316", "316L", "410"],
        types: ["Elbow", "Tee", "Reducer", "Stub End", "Cap"],
        applications: [
            "Piping systems",
            "Process piping",
            "Refinery piping",
            "Industrial fluid handling",
        ],
        industries: ["Oil Refineries", "Chemical Plants", "Fertilizer Plants", "Petrochemical Plants"],
        standards: "I.S, AGMA, DIN Standards and IPPS",
    },
    {
        slug: "pipes-tubes",
        name: "Pipes & Tubes",
        category: "pipes",
        categoryLabel: "Pipes & Tubes",
        image: "/images/products/pipes.jpg",
        shortDescription:
            "Stainless steel seamless and welded pipes for process and structural applications.",
        overview:
            "SM Metal Impex supplies Seamless Pipes, ERW Pipes, IBR Pipes, CS Pipe, MS Pipe and SS Pipe — in stainless steel, carbon steel and alloy steel — for industrial applications.",
        specifications: [
            { label: "Pipe Types", value: "Seamless · ERW · IBR Pipes · CS · MS · SS" },
            { label: "Form", value: "Pipes, Tubes" },
            { label: "Standards", value: "I.S · AGMA · DIN · IPPS" },
            { label: "Inspection", value: "Third-party inspection available" },
        ],
        grades: ["304", "304L", "310", "316", "316L", "410"],
        types: ["Seamless Pipe", "ERW Pipe", "IBR Pipe", "Welded Pipe"],
        applications: [
            "Process piping",
            "Structural applications",
            "Refinery piping",
            "Industrial fluid handling",
        ],
        industries: ["Oil Refineries", "Chemical Plants", "Power Industries", "Cement Industries"],
        standards: "I.S, AGMA, DIN Standards and IPPS",
    },
    {
        slug: "wire",
        name: "Wire",
        category: "long",
        categoryLabel: "Long Products",
        image: "/images/products/wire.jpg",
        shortDescription:
            "Stainless steel industrial wire supplied in coils for manufacturing and fabrication.",
        overview:
            "SM Metal Impex supplies industrial wire in coils — in stainless steel and other metals — for manufacturing and fabrication applications.",
        specifications: [
            { label: "Form", value: "Wire coils" },
            { label: "Materials", value: "Stainless Steel · Carbon Steel · Alloy Steel · Nickel Alloy" },
            { label: "Standards", value: "I.S · AGMA · DIN · IPPS" },
            { label: "Inspection", value: "Third-party inspection available" },
        ],
        grades: ["304", "304L", "316", "316L"],
        types: ["Wire Coil"],
        applications: [
            "Manufacturing",
            "Fabrication",
            "Fasteners",
            "Welding consumables",
        ],
        industries: ["Textile Machineries", "Industrial Machineries", "Power Industries"],
        standards: "I.S, AGMA, DIN Standards and IPPS",
    },
    {
        slug: "sheets-plates-coil",
        name: "Sheets, Plates & Coil",
        category: "flat",
        categoryLabel: "Flat Products",
        image: "/images/products/sheet-plate.jpg",
        shortDescription:
            "Stainless steel sheets and plates with consistent finish for industrial use.",
        overview:
            "SM Metal Impex supplies sheets, plates and coils in stainless steel, carbon steel, alloy steel and other metals — for industrial use.",
        specifications: [
            { label: "Forms", value: "Sheets · Plates · Coils" },
            { label: "Materials", value: "Stainless Steel · Carbon Steel · Alloy Steel · Nickel Alloy · Copper Alloy" },
            { label: "Standards", value: "I.S · AGMA · DIN · IPPS" },
            { label: "Inspection", value: "Third-party inspection available" },
        ],
        grades: ["304", "304L", "310", "316", "316L", "410"],
        types: ["Sheet", "Plate", "Coil"],
        applications: [
            "Industrial fabrication",
            "Structural use",
            "Chemical equipment",
            "Piping & ducting",
        ],
        industries: ["Chemical Plants", "Petrochemical Plants", "Fertilizer Plants", "Cement Industries"],
        standards: "I.S, AGMA, DIN Standards and IPPS",
    },
    {
        slug: "flanges",
        name: "Flanges",
        category: "flanges",
        categoryLabel: "Flanges",
        image: "/images/products/flanges.jpg",
        shortDescription:
            "Industrial pipe connection flanges available with third-party inspection.",
        overview:
            "SM Metal Impex is an Authorised Manufacturer of IBR Flanges — supplying industrial pipe connection flanges in stainless steel, carbon steel and alloy steel.",
        specifications: [
            { label: "Type", value: "IBR Flanges" },
            { label: "Connection", value: "Pipe connection flanges" },
            { label: "Standards", value: "I.S · AGMA · DIN · IPPS" },
            { label: "Inspection", value: "Third-party inspection available" },
        ],
        grades: ["304", "304L", "310", "316", "316L", "410"],
        types: ["IBR Flange"],
        applications: [
            "Pipe connections",
            "Process piping",
            "Refinery piping",
            "Industrial assemblies",
        ],
        industries: ["Oil Refineries", "Chemical Plants", "Petrochemical Plants", "Power Industries"],
        standards: "I.S, AGMA, DIN Standards and IPPS",
    },
    {
        slug: "forged-fittings",
        name: "Forged Fittings",
        category: "fittings",
        categoryLabel: "Fittings",
        image: "/images/products/forged-fittings.jpg",
        shortDescription:
            "Forged pipe fittings — couplings, nipples, unions, plugs and related components.",
        overview:
            "SM Metal Impex supplies forged fittings — including Socket-weld Fittings, Screwed Fittings and Forged Fittings — for industrial pipe connection needs.",
        specifications: [
            { label: "Types", value: "Socket-weld · Screwed · Forged" },
            { label: "Components", value: "Couplings · Nipples · Unions · Caps · Plugs" },
            { label: "Standards", value: "I.S · AGMA · DIN · IPPS" },
            { label: "Inspection", value: "Third-party inspection available" },
        ],
        grades: ["304", "304L", "316", "316L"],
        types: ["Socket-weld Fitting", "Screwed Fitting", "Forged Fitting"],
        applications: [
            "Pipe connections",
            "Small-bore piping",
            "Process piping",
            "Instrumentation lines",
        ],
        industries: ["Oil Refineries", "Chemical Plants", "Pharmaceutical Plants", "Power Industries"],
        standards: "I.S, AGMA, DIN Standards and IPPS",
    },
    {
        slug: "valves",
        name: "Valves",
        category: "valves",
        categoryLabel: "Valves",
        image: "/images/products/valves.jpg",
        shortDescription:
            "Industrial valves for flow-control applications — manufactured to I.S, AGMA and DIN standards.",
        overview:
            "SM Metal Impex is engaged in the development of Flow-Control Systems, Valve Automation and Industrial Valves — supported by in-house designing and development with ultramodern tools.",
        specifications: [
            { label: "Focus", value: "Flow-Control Systems · Valve Automation · Industrial Valves" },
            { label: "Development", value: "In-house designing & development" },
            { label: "Standards", value: "I.S · AGMA · DIN · IPPS" },
            { label: "Inspection", value: "Third-party inspection available" },
        ],
        grades: ["304", "304L", "316", "316L"],
        types: ["Industrial Valve", "Flow-Control System", "Valve Automation"],
        applications: [
            "Flow control",
            "Process piping",
            "Industrial automation",
            "Plant operations",
        ],
        industries: ["Oil Refineries", "Chemical Plants", "Petrochemical Plants", "Power Industries"],
        standards: "I.S, AGMA, DIN Standards and IPPS",
    },
    {
        slug: "angles-channel-flats",
        name: "Angles - Chanel & Flats",
        category: "structural",
        categoryLabel: "Angles, Channel & Flats",
        image: "/images/products/angles-channel-flats.jpg",
        shortDescription:
            "Industrial angles, channels and flats in stainless steel and other metals.",
        overview:
            "SM Metal Impex supplies angles, channels and flats in stainless steel, carbon steel, alloy steel and other metals — for structural and industrial applications.",
        specifications: [
            { label: "Forms", value: "Angles · Channels · Flats" },
            { label: "Materials", value: "Stainless Steel · Carbon Steel · Alloy Steel" },
            { label: "Standards", value: "I.S · AGMA · DIN · IPPS" },
            { label: "Inspection", value: "Third-party inspection available" },
        ],
        grades: ["304", "304L", "316", "316L"],
        types: ["Angle", "Channel", "Flat"],
        applications: [
            "Structural steelwork",
            "Industrial frameworks",
            "Fabrication",
            "Support structures",
        ],
        industries: ["Construction", "Industrial Machineries", "Power Industries", "Cement Industries"],
        standards: "I.S, AGMA, DIN Standards and IPPS",
    },
    {
        slug: "fastners",
        name: "Fastners",
        category: "fastners",
        categoryLabel: "Fastners",
        image: "/images/products/fastners.jpg",
        shortDescription:
            "Industrial fasteners including nuts, bolts, studs and washers for pipe and structural assemblies.",
        overview:
            "SM Metal Impex supplies industrial fasteners — including Nuts, Bolts, Studs and Washers — for pipe and structural assemblies.",
        specifications: [
            { label: "Components", value: "Nuts · Bolts · Studs · Washers" },
            { label: "Materials", value: "Stainless Steel · Carbon Steel · Alloy Steel" },
            { label: "Standards", value: "I.S · AGMA · DIN · IPPS" },
            { label: "Inspection", value: "Third-party inspection available" },
        ],
        grades: ["304", "304L", "316", "316L"],
        types: ["Nut", "Bolt", "Stud", "Washer"],
        applications: [
            "Pipe assemblies",
            "Structural assemblies",
            "Flange connections",
            "Industrial fabrication",
        ],
        industries: ["Oil Refineries", "Chemical Plants", "Power Industries", "Industrial Machineries"],
        standards: "I.S, AGMA, DIN Standards and IPPS",
    },
];